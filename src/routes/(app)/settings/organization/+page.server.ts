import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, parent }) => {
	const { org, memberRole } = await parent();

	const data = await auth.api.getFullOrganization({
		query: { organizationId: org.id },
		headers: request.headers
	});

	return { organization: data, memberRole };
};

export const actions: Actions = {
	update: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const orgId = locals.session.activeOrganizationId!;

		const form = await request.formData();
		const name = form.get('name')?.toString().trim();

		if (!name) return fail(400, { error: 'Organization name is required' });

		try {
			await auth.api.updateOrganization({
				headers: request.headers,
				body: { organizationId: orgId, data: { name } }
			});
		} catch (e) {
			console.error('[org settings] updateOrganization failed:', e);
			return fail(500, { error: 'Failed to update organization name' });
		}

		return { success: true };
	}
};
