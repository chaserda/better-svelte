import { mkdir, writeFile } from 'node:fs/promises';
import { fail, redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import type { Actions } from './$types';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;

export const actions: Actions = {
	updateProfile: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');

		const form = await request.formData();
		const name = form.get('name')?.toString().trim();

		if (!name) return fail(400, { profileError: 'Name is required' });

		try {
			await auth.api.updateUser({
				headers: request.headers,
				body: { name }
			});
		} catch {
			return fail(500, { profileError: 'Failed to update profile' });
		}

		return { profileSuccess: true };
	},

	uploadAvatar: async ({ request, locals }) => {
		if (!locals.user || !locals.session) return redirect(302, '/auth/login');
		const user = locals.user;

		const form = await request.formData();
		const file = form.get('avatar') as File | null;

		if (!file || file.size === 0) return fail(400, { avatarError: 'No file selected' });
		if (file.size > MAX_SIZE) return fail(400, { avatarError: 'File must be under 5MB' });
		if (!ALLOWED_TYPES.includes(file.type)) {
			return fail(400, { avatarError: 'File must be a JPEG, PNG, GIF, or WebP image' });
		}

		const ext = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
		const filename = `${user.id}.${ext}`;
		const dir = 'static/uploads/avatars';

		await mkdir(dir, { recursive: true });
		await writeFile(`${dir}/${filename}`, Buffer.from(await file.arrayBuffer()));

		try {
			await auth.api.updateUser({
				headers: request.headers,
				body: { image: `/uploads/avatars/${filename}` }
			});
		} catch {
			return fail(500, { avatarError: 'Failed to save avatar' });
		}

		return { avatarSuccess: true };
	}
};
