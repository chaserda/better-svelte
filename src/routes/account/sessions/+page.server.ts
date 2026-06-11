import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request }) => {
	if (!locals.user || !locals.session) return redirect(302, '/auth/login');
	const sessions = await auth.api.listSessions({ headers: request.headers });
	return { sessions: sessions ?? [], currentSessionToken: locals.session?.token };
};

export const actions: Actions = {
	revoke: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const form = await request.formData();
		const sessionToken = form.get('sessionToken')?.toString();
		if (!sessionToken) return fail(400, { error: 'Session token is required' });
		try {
			await auth.api.revokeSession({ headers: request.headers, body: { token: sessionToken } });
		} catch {
			return fail(500, { error: 'Failed to revoke session' });
		}
		return { success: true };
	},

	revokeOthers: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		try {
			await auth.api.revokeOtherSessions({ headers: request.headers });
		} catch {
			return fail(500, { error: 'Failed to revoke sessions' });
		}
		return { success: true };
	}
};
