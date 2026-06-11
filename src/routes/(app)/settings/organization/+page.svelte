<script lang="ts">
	import { toast } from 'svelte-sonner';
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card';
	import * as Field from '$lib/components/ui/field';
	import { Input } from '$lib/components/ui/input/index.js';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let name = $state(data.organization?.name ?? '');

	const isOwner = $derived(data.memberRole === 'owner');

	$effect(() => {
		if (form?.success) toast.success('Saved successfully!', { position: 'top-center' });
		if (form?.error) toast.error(form.error, { position: 'top-center' });
	});
</script>

<svelte:head>
	<title>Organization Settings | Better Svelte</title>
</svelte:head>

<Card.Root>
	<Card.Content>
		<form
			method="POST"
			action="?/update"
			use:enhance={() =>
				async ({ update }) =>
					update({ reset: false })}
			class="flex max-w-2xl flex-col gap-6"
		>
			<Field.Set>
				<Field.Legend>General Settings</Field.Legend>
				<Field.Description>Change your organization's general settings</Field.Description>
				<Field.Group>
					<Field.Field>
						<Field.Label for="name">Organization name</Field.Label>
						<Input id="name" name="name" bind:value={name} required disabled={!isOwner} />
					</Field.Field>

					<Field.Field>
						<Field.Label for="slug">Slug</Field.Label>
						<Input
							id="slug"
							value={data.organization?.slug ?? ''}
							disabled
							class="text-muted-foreground"
						/>
						<Field.Description>The slug cannot be changed after creation.</Field.Description>
					</Field.Field>

				</Field.Group>
			</Field.Set>
			<div>
				<Button type="submit" disabled={!isOwner}>Save changes</Button>
			</div>
		</form>
	</Card.Content>
</Card.Root>
