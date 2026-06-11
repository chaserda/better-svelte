<script lang="ts">
	import { enhance } from '$app/forms';
	import { authClient } from '$lib/authClient';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Field, FieldGroup, FieldLabel } from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import AuthBanner from '../components/auth-banner.svelte';
	import PasswordStrength from '../components/password-strength.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const redirectTo = $derived(data.redirectTo ?? null);

	let googleLoading = $state(false);
	let password = $state('');

	async function signUpWithGoogle() {
		googleLoading = true;
		try {
			await authClient.signIn.social({ provider: 'google', callbackURL: redirectTo ?? '/' });
		} finally {
			googleLoading = false;
		}
	}
</script>

{#if form?.error}
	<AuthBanner variant="error">{form?.error}</AuthBanner>
{/if}

<Card.Root class="overflow-hidden">
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Create an account</Card.Title>
		<Card.Description>Please enter your details to sign up.</Card.Description>
	</Card.Header>
	<Card.Content class="px-6 md:px-8">
		<form method="post" action="?/register" use:enhance>
			<FieldGroup class="gap-4">
				<Field>
					<FieldLabel for="name">Full name</FieldLabel>
					<Input
						id="name"
						name="name"
						type="text"
						placeholder="Jane Smith"
						value={form?.values?.name ?? ''}
						autocomplete="name"
						required
						class="h-10 rounded-2xl"
					/>
				</Field>

				<Field>
					<FieldLabel for="email">Email</FieldLabel>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="you@example.com"
						value={form?.values?.email ?? ''}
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
						placeholder="Choose at least 8 characters"
						autocomplete="new-password"
						required
						class="h-10 rounded-2xl"
						bind:value={password}
					/>
					<PasswordStrength value={password} />
				</Field>

				<Button type="submit" class="h-10 w-full rounded-2xl">Create account</Button>

				<div class="relative flex items-center gap-3">
					<div class="h-px flex-1 bg-border"></div>
					<span class="text-xs text-muted-foreground">or</span>
					<div class="h-px flex-1 bg-border"></div>
				</div>

				<Button
					type="button"
					variant="outline"
					class="h-10 w-full gap-2 rounded-2xl"
					onclick={signUpWithGoogle}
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
			</FieldGroup>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center text-center text-sm">
		Already have an account? <a
			href={redirectTo ? `/auth/login?redirectTo=${encodeURIComponent(redirectTo)}` : '/auth/login'}
			class="underline">Login here</a
		>
	</Card.Footer>
</Card.Root>
