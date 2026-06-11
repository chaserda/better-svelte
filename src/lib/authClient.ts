import { passkeyClient } from '@better-auth/passkey/client';
import { adminClient, organizationClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/svelte';

export const authClient = createAuthClient({
	plugins: [adminClient(), organizationClient(), passkeyClient()]
});

export const { signIn, signUp, signOut, useSession } = authClient;
