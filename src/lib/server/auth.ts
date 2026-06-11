import { passkey } from '@better-auth/passkey';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { betterAuth } from 'better-auth/minimal';
import { admin, organization } from 'better-auth/plugins';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { eq } from 'drizzle-orm';
import { getRequestEvent } from '$app/server';
import { env } from '$env/dynamic/private';
import { db } from '$lib/server/db';
import { member } from '$lib/server/db/schema/auth.schema';

import { sendInvitationEmail, sendVerificationEmail } from '$lib/server/email';

async function getInitialOrganization(userId: string) {
	const [row] = await db
		.select({ id: member.organizationId })
		.from(member)
		.where(eq(member.userId, userId))
		.limit(1);
	return row ?? null;
}

export const auth = betterAuth({
	baseURL: env.ORIGIN,
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: !!env.RESEND_API_KEY
	},
	emailVerification: {
		sendVerificationEmail: async ({ user, url }: { user: { email: string }; url: string }) => {
			await sendVerificationEmail(user.email, url);
		}
	},
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID!,
			clientSecret: env.GOOGLE_CLIENT_SECRET!
		}
	},
	user: { deleteUser: { enabled: true } },
	plugins: [
		admin(),
		organization({
			async sendInvitationEmail(data) {
				const inviteUrl = `${env.ORIGIN}/account/organizations`;
				await sendInvitationEmail(
					data.email,
					data.inviter.user.name,
					data.organization.name,
					inviteUrl
				);
			}
		}),
		passkey(),
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	],
	databaseHooks: {
		session: {
			create: {
				before: async (session) => {
					const organization = await getInitialOrganization(session.userId);
					return {
						data: {
							...session,
							activeOrganizationId: organization?.id
						}
					};
				}
			}
		}
	}
});
