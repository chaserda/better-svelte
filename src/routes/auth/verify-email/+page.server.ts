import { fail, redirect } from '@sveltejs/kit';
import { emailSchema } from '$lib/schemas/auth';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals, url }) => {
	if (locals.session) return redirect(302, '/dashboard');
	return { email: url.searchParams.get('email') ?? '' };
};

export const actions: Actions = {
	resend: async (event) => {
		const formData = await event.request.formData();

		const parsed = emailSchema.safeParse(Object.fromEntries(formData));
		if (!parsed.success) {
			return fail(400, {
				email: formData.get('email')?.toString() ?? '',
				error: parsed.error.issues[0].message
			});
		}

		const { email } = parsed.data;

		try {
			await auth.api.sendVerificationEmail({
				body: { email, callbackURL: '/auth/login?verified=true' },
				headers: event.request.headers
			});
		} catch {
			return fail(500, {
				email,
				error: 'Failed to send verification email. Please try again.'
			});
		}

		return { email, resent: true };
	}
};
