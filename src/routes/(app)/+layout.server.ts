import { redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, request }) => {
	if (!locals.user || !locals.session) return redirect(302, '/auth/login');

	const user = locals.user;
	const activeOrgId = locals.session.activeOrganizationId;

	const organizations = await auth.api.listOrganizations({ headers: request.headers });

	if (organizations.length === 0) return redirect(302, '/onboarding');

	const org = organizations.find((o) => o.id === activeOrgId) ?? organizations[0];

	if (org.id !== activeOrgId) {
		await auth.api.setActiveOrganization({
			headers: request.headers,
			body: { organizationId: org.id }
		});
	}

	const activeMember = await auth.api.getActiveMemberRole({ headers: request.headers });

	return {
		user,
		org,
		memberRole: activeMember?.role ?? 'member'
	};
};
