import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request }) => {
	if (!locals.user || !locals.session) return redirect(302, '/auth/login');
	const [accounts, passkeys] = await Promise.all([
		auth.api.listUserAccounts({ headers: request.headers }),
		auth.api.listPasskeys({ headers: request.headers })
	]);
	return { accounts, passkeys: passkeys ?? [] };
};

export const actions: Actions = {
	deletePasskey: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const form = await request.formData();
		const id = form.get('id')?.toString();
		if (!id) return fail(400, { error: 'Passkey ID is required' });
		try {
			await auth.api.deletePasskey({ headers: request.headers, body: { id } });
		} catch {
			return fail(500, { error: 'Failed to delete passkey' });
		}
		return { success: true };
	}
};
