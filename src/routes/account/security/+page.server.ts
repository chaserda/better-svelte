import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions } from './$types';

export const actions: Actions = {
	changePassword: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const currentPassword = form.get('currentPassword')?.toString();
		const newPassword = form.get('newPassword')?.toString();
		const confirmPassword = form.get('confirmPassword')?.toString();

		if (!currentPassword || !newPassword || !confirmPassword) {
			return fail(400, { passwordError: 'All fields are required' });
		}
		if (newPassword !== confirmPassword) {
			return fail(400, { passwordError: 'New passwords do not match' });
		}
		if (newPassword.length < 8) {
			return fail(400, { passwordError: 'Password must be at least 8 characters' });
		}

		try {
			await auth.api.changePassword({
				headers: request.headers,
				body: { currentPassword, newPassword, revokeOtherSessions: true }
			});
		} catch {
			return fail(400, { passwordError: 'Current password is incorrect' });
		}

		return { passwordSuccess: true };
	},

	deleteAccount: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const password = form.get('password')?.toString();

		if (!password) return fail(400, { deleteError: 'Password is required to delete your account' });

		try {
			await auth.api.deleteUser({
				headers: request.headers,
				body: { password }
			});
		} catch {
			return fail(400, { deleteError: 'Incorrect password' });
		}

		redirect(302, '/auth/login');
	}
};
