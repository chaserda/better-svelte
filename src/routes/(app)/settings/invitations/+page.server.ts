import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, parent }) => {
	const { org } = await parent();

	const invitations = await auth.api.listInvitations({
		headers: request.headers,
		query: { organizationId: org.id }
	});

	return { invitations: invitations ?? [] };
};

export const actions: Actions = {
	invite: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const orgId = locals.session.activeOrganizationId;

		const form = await request.formData();
		const email = form.get('email')?.toString().trim();
		const roleRaw = form.get('role')?.toString() ?? 'member';
		const role = (['member', 'admin', 'owner'] as const).includes(roleRaw as 'member')
			? (roleRaw as 'member' | 'admin' | 'owner')
			: 'member';

		if (!email) return fail(400, { action: 'invite', error: 'Email is required' });

		try {
			await auth.api.createInvitation({
				headers: request.headers,
				body: { email, role, organizationId: orgId }
			});
		} catch {
			return fail(500, { action: 'invite', error: 'Failed to send invitation' });
		}

		return { action: 'invite', success: true };
	},

	cancel: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const invitationId = form.get('invitationId')?.toString();
		if (!invitationId) return fail(400, { error: 'Invitation ID is required' });

		try {
			await auth.api.cancelInvitation({
				headers: request.headers,
				body: { invitationId }
			});
		} catch {
			return fail(500, { error: 'Failed to cancel invitation' });
		}

		return { success: true };
	}
};
