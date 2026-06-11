<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Field, FieldGroup, FieldLabel } from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import AuthBanner from '../auth/components/auth-banner.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

{#if form?.error}
	<AuthBanner variant="error">{form?.error}</AuthBanner>
{/if}

<Card.Root class="overflow-hidden">
	<Card.Header class="text-center">
		<Card.Title class="text-xl">Create an organization</Card.Title>
		<Card.Description>Set up your workspace to get started.</Card.Description>
	</Card.Header>
	<Card.Content class="px-6 md:px-8">
		<form method="post" action="?/createOrg" use:enhance>
			<FieldGroup class="gap-4">
				<Field>
					<FieldLabel for="name">Organization name</FieldLabel>
					<Input
						id="name"
						name="name"
						type="text"
						placeholder="Acme Inc."
						value={form?.values?.name ?? ''}
						autocomplete="organization"
						required
						class="h-10 rounded-2xl"
					/>
				</Field>

<Button type="submit" class="h-10 w-full rounded-2xl">Create organization</Button>
			</FieldGroup>
		</form>
	</Card.Content>
	<Card.Footer class="justify-center text-center text-sm">
		Not ready to create an organization? <a href="/account" class="underline">View Account</a>
	</Card.Footer>
</Card.Root>
