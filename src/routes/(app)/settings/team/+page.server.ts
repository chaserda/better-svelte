import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, parent }) => {
	const { org } = await parent();

	const { members } = await auth.api.listMembers({
		headers: request.headers,
		query: { organizationId: org.id }
	});

	return { members };
};

export const actions: Actions = {
	updateRole: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const orgId = locals.session.activeOrganizationId;

		const form = await request.formData();
		const memberId = form.get('memberId')?.toString();
		const role = form.get('role')?.toString();

		if (!memberId) return fail(400, { action: 'updateRole', error: 'Member ID is required' });
		if (!role) return fail(400, { action: 'updateRole', error: 'Invalid role' });

		if (!(['member', 'admin', 'owner'] as const).includes(role as 'member')) {
			return fail(400, { action: 'updateRole', error: 'Invalid role' });
		}

		try {
			await auth.api.updateMemberRole({
				headers: request.headers,
				body: { memberId, role, organizationId: orgId }
			});
		} catch {
			return fail(500, { action: 'updateRole', error: 'Failed to update role' });
		}

		return { action: 'updateRole', success: true };
	},

	remove: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const orgId = locals.session.activeOrganizationId!;

		const form = await request.formData();
		const memberId = form.get('memberId')?.toString();

		if (!memberId) return fail(400, { action: 'remove', error: 'Member ID is required' });

		try {
			await auth.api.removeMember({
				headers: request.headers,
				body: { memberIdOrEmail: memberId, organizationId: orgId }
			});
		} catch {
			return fail(500, { action: 'remove', error: 'Failed to remove member' });
		}

		return { action: 'remove', success: true };
	}
};
