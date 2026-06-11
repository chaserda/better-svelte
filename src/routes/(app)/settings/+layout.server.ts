import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ parent }) => {
	const { memberRole } = await parent();

	if (memberRole !== 'admin' && memberRole !== 'owner') {
		return redirect(302, '/dashboard');
	}

	return { memberRole };
};
