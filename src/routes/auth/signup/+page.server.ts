import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { registerSchema } from '$lib/schemas/auth';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.session) return redirect(302, '/dashboard');
	return { redirectTo: url.searchParams.get('redirectTo') };
};

export const actions: Actions = {
	register: async (event) => {
		const formData = await event.request.formData();

		const parsed = registerSchema.safeParse(Object.fromEntries(formData));
		if (!parsed.success) {
			return fail(400, {
				error: parsed.error.issues[0].message,
				values: {
					name: formData.get('name')?.toString(),
					email: formData.get('email')?.toString()
				}
			});
		}

		const { name, email, password } = parsed.data;

		try {
			await auth.api.signUpEmail({
				headers: event.request.headers,
				body: { name, email, password, callbackURL: '/auth/login?verified=true' }
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, {
					error: error.message || 'Unable to create your account.',
					values: { name, email }
				});
			}
			return fail(500, {
				error: 'Unexpected error while creating the account.',
				values: { name, email }
			});
		}

		return redirect(302, `/auth/verify-email?email=${encodeURIComponent(email)}`);
	}
};
