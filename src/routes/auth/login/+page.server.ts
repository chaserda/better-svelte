import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { loginSchema } from '$lib/schemas/auth';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

const DASHBOARD_PATH = '/dashboard';

function safeRedirectTo(value: string | null | undefined): string {
	if (!value || !value.startsWith('/') || value.startsWith('//')) return DASHBOARD_PATH;
	return value;
}

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.session) return redirect(302, DASHBOARD_PATH);
	return {
		redirectTo: url.searchParams.get('redirectTo'),
		verified: url.searchParams.get('verified') === 'true'
	};
};

export const actions: Actions = {
	login: async (event) => {
		const formData = await event.request.formData();
		const redirectToRaw = formData.get('redirectTo')?.toString();
		const redirectTo = safeRedirectTo(redirectToRaw);

		const parsed = loginSchema.safeParse(Object.fromEntries(formData));
		if (!parsed.success) {
			return fail(400, {
				error: parsed.error.issues[0].message,
				email: formData.get('email')?.toString()
			});
		}

		const { email, password } = parsed.data;

		try {
			await auth.api.signInEmail({
				headers: event.request.headers,
				body: { email, password }
			});
		} catch (error) {
			if (error instanceof APIError) {
				if (error.message.toLowerCase().includes('not verified')) {
					const params = new URLSearchParams({ email });
					if (redirectToRaw) params.set('redirectTo', redirectToRaw);
					return redirect(302, `/auth/verify-email?${params}`);
				}
				return fail(400, {
					error: error.message || 'Unable to sign in with those credentials.',
					email
				});
			}
			return fail(500, { error: 'Unexpected error while signing in.', email });
		}

		return redirect(302, redirectTo);
	}
};
