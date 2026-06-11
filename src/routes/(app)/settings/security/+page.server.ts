import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { memberRole } = await parent();

	if (memberRole !== 'owner') {
		return redirect(302, '/dashboard');
	}
};

export const actions: Actions = {
	deleteOrg: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const orgId = locals.session.activeOrganizationId ?? undefined;

		const form = await request.formData();
		const confirmation = form.get('confirmation')?.toString().trim();

		const org = await auth.api.getFullOrganization({
			query: { organizationId: orgId },
			headers: request.headers
		});

		if (!org || confirmation !== org.name) {
			return fail(400, { deleteError: 'Organization name does not match' });
		}

		try {
			await auth.api.deleteOrganization({
				headers: request.headers,
				body: { organizationId: orgId }
			});
		} catch {
			return fail(500, { deleteError: 'Failed to delete organization' });
		}

		redirect(302, '/account/organizations');
	}
};
