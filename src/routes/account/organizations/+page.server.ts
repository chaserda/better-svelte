import { fail, redirect } from '@sveltejs/kit';
import { and, eq, gt } from 'drizzle-orm';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { invitation, organization, user as userTable } from '$lib/server/db/schema/auth.schema';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request }) => {
	if (!locals.user || !locals.session) return redirect(302, '/auth/login');
	const user = locals.user;

	const [organizations, invitations] = await Promise.all([
		auth.api.listOrganizations({ headers: request.headers }),
		db
			.select({
				id: invitation.id,
				role: invitation.role,
				expiresAt: invitation.expiresAt,
				orgId: organization.id,
				orgName: organization.name,
				orgSlug: organization.slug,
				inviterName: userTable.name
			})
			.from(invitation)
			.innerJoin(organization, eq(invitation.organizationId, organization.id))
			.innerJoin(userTable, eq(invitation.inviterId, userTable.id))
			.where(
				and(
					eq(invitation.email, user.email),
					eq(invitation.status, 'pending'),
					gt(invitation.expiresAt, new Date())
				)
			)
	]);

	return { organizations, invitations };
};

export const actions: Actions = {
	createOrg: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const name = form.get('name')?.toString().trim();

		if (!name) return fail(400, { createError: 'Organization name is required' });

		const slug = name
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');

		try {
			await auth.api.createOrganization({
				headers: request.headers,
				body: { name, slug }
			});
		} catch {
			return fail(500, {
				createError: 'Failed to create organization. The name may already be taken.'
			});
		}

		redirect(302, '/dashboard');
	},

	accept: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const invitationId = form.get('invitationId')?.toString();

		if (!invitationId) return fail(400, { error: 'Missing invitation ID' });

		try {
			await auth.api.acceptInvitation({ headers: request.headers, body: { invitationId } });
		} catch {
			return fail(500, { error: 'Failed to accept invitation. Please try again.' });
		}

		redirect(302, '/dashboard');
	},

	open: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const organizationId = form.get('organizationId')?.toString();

		if (!organizationId) return fail(400, { error: 'Missing organization ID' });

		try {
			await auth.api.setActiveOrganization({ headers: request.headers, body: { organizationId } });
		} catch {
			return fail(500, { error: 'Failed to switch organization. Please try again.' });
		}

		redirect(302, '/dashboard');
	},

	decline: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const invitationId = form.get('invitationId')?.toString();

		if (!invitationId) return fail(400, { error: 'Missing invitation ID' });

		try {
			await auth.api.rejectInvitation({ headers: request.headers, body: { invitationId } });
		} catch {
			return fail(500, { error: 'Failed to decline invitation. Please try again.' });
		}

		return { declined: true };
	}
};
