import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (!locals.session) return redirect(302, '/auth/login');
	return {};
};

export const actions: Actions = {
	createOrg: async ({ request, locals }) => {
		if (!locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const name = form.get('name')?.toString().trim();

		if (!name)
			return fail(400, { error: 'Organization name is required.', values: { name: '' } });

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
				error: 'Failed to create organization. The name may already be taken.',
				values: { name }
			});
		}

		redirect(302, '/dashboard');
	}
};
