<script lang="ts">
	import FingerprintIcon from '@lucide/svelte/icons/fingerprint';
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { authClient } from '$lib/authClient';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Field, FieldGroup, FieldLabel } from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import AuthBanner from '../components/auth-banner.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const verifiedEmail = $derived(data.verified ?? false);
	const redirectTo = $derived(data.redirectTo ?? null);

	let passkeyError = $state('');
	let passkeyLoading = $state(false);
	let googleLoading = $state(false);

	async function signInWithGoogle() {
		googleLoading = true;
		await authClient.signIn.social({ provider: 'google', callbackURL: redirectTo ?? '/' });
		googleLoading = false;
	}

	async function signInWithPasskey() {
		passkeyError = '';
		passkeyLoading = true;
		const { error } = await authClient.signIn.passkey();
		passkeyLoading = false;
		if (error) {
			passkeyError = error.message ?? 'Passkey sign in failed.';
		} else {
			goto(redirectTo ?? '/dashboard');
		}
	}
</script>

{#if verifiedEmail}
	<AuthBanner variant="success">Email verified — you can now sign in.</AuthBanner>
{/if}

{#if form?.error || passkeyError}
	<AuthBanner variant="error">{form?.error ?? passkeyError}</AuthBanner>
{/if}

<Card.Root class="overflow-hidden">
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Welcome back</Card.Title>
		<Card.Description>Please enter your credentials to sign in</Card.Description>
	</Card.Header>
	<Card.Content class="px-6 md:px-8">
		<form method="post" action="?/login" use:enhance>
			{#if redirectTo}
				<input type="hidden" name="redirectTo" value={redirectTo} />
			{/if}
			<FieldGroup class="gap-4">
				<Field>
					<FieldLabel for="email">Email</FieldLabel>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="you@example.com"
						value={form?.email ?? ''}
						autocomplete="email"
						required
						class="h-10 rounded-2xl"
					/>
				</Field>

				<Field>
					<FieldLabel for="password">Password</FieldLabel>
					<Input
						id="password"
						name="password"
						type="password"
						placeholder="Enter your password"
						autocomplete="current-password"
						required
						class="h-10 rounded-2xl"
					/>
				</Field>

				<Button type="submit" class="h-10 w-full cursor-pointer rounded-2xl">Login</Button>

				<div class="relative flex items-center gap-3">
					<div class="h-px flex-1 bg-border"></div>
					<span class="text-xs text-muted-foreground">or</span>
					<div class="h-px flex-1 bg-border"></div>
				</div>

				<Button
					type="button"
					variant="outline"
					class="h-10 w-full cursor-pointer gap-2 rounded-2xl"
					onclick={signInWithGoogle}
					disabled={googleLoading}
				>
					<svg class="size-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
							fill="#4285F4"
						/>
						<path
							d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
							fill="#34A853"
						/>
						<path
							d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
							fill="#FBBC05"
						/>
						<path
							d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
							fill="#EA4335"
						/>
					</svg>
					{googleLoading ? 'Redirecting…' : 'Continue with Google'}
				</Button>

				<Button
					type="button"
					variant="outline"
					class="h-10 w-full cursor-pointer gap-2 rounded-2xl"
					onclick={signInWithPasskey}
					disabled={passkeyLoading}
				>
					<FingerprintIcon class="size-4" />
					{passkeyLoading ? 'Waiting for passkey…' : 'Sign in with passkey'}
				</Button>
			</FieldGroup>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center text-center text-sm">
		Don't have an account? <a
			href={redirectTo
				? `/auth/signup?redirectTo=${encodeURIComponent(redirectTo)}`
				: '/auth/signup'}
			class="underline">Sign up</a
		>
	</Card.Footer>
</Card.Root>
