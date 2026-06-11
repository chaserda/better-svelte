<script lang="ts">
	import { enhance } from '$app/forms';
	import * as Card from '$lib/components/ui/card/index.js';
	import AuthBanner from '../components/auth-banner.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const email = $derived(form?.email ?? data.email);
</script>

{#if form?.resent}
	<AuthBanner variant="success">Verification email resent — please check your inbox.</AuthBanner>
{/if}

{#if form?.error}
	<AuthBanner variant="error">{form?.error}</AuthBanner>
{/if}

<Card.Root class="overflow-hidden">
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Verify your email</Card.Title>
	</Card.Header>
	<Card.Content class="flex justify-center px-6 text-center md:px-8">
		<div class="flex flex-col gap-3">
			<form method="post" action="?/resend" use:enhance>
				<input type="hidden" name="email" value={email} />
				<p>
					If <strong class="text-foreground">{email}</strong> is not already registered, a
					verification link is on its way. Didn't receive it?
					<button class="inline cursor-pointer underline" type="submit"
						><strong>Resend email</strong></button
					>
				</p>
			</form>
		</div>
	</Card.Content>
	<Card.Footer class="justify-center text-center text-sm">
		Already have an account? <a href="/auth/login" class="underline">Sign in</a>
	</Card.Footer>
</Card.Root>
