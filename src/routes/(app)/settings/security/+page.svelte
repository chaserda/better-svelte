<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card';
	import * as Field from '$lib/components/ui/field';
	import { Input } from '$lib/components/ui/input/index.js';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showDeleteConfirm = $state(false);
</script>

<div class="flex flex-col gap-4">
	<Card.Root>
		<Card.Header>
			<Card.Title>Danger Zone</Card.Title>
			<Card.Description
				>Permanently delete <span class="font-medium text-foreground">{data?.org?.name}</span> and all
				of its data. This action cannot be undone.</Card.Description
			>
		</Card.Header>
		<Card.Content>
			{#if !showDeleteConfirm}
				<div>
					<Button variant="destructive" onclick={() => (showDeleteConfirm = true)}>
						Delete organization
					</Button>
				</div>
			{:else}
				<div
					class="flex flex-col gap-4 rounded-lg border border-destructive/40 bg-destructive/5 p-4"
				>
					<p class="text-sm font-medium">
						Type <span class="font-mono font-semibold">{data?.org?.name}</span> to confirm deletion.
					</p>

					<form method="POST" action="?/deleteOrg" use:enhance class="flex flex-col gap-4">
						{#if form?.deleteError}
							<p class="text-sm text-destructive">{form.deleteError}</p>
						{/if}

						<Field.Group>
							<Field.Field>
								<Field.Label for="confirmation">Organization name</Field.Label>
								<Input
									id="confirmation"
									name="confirmation"
									placeholder={data?.org?.name}
									required
								/>
							</Field.Field>
						</Field.Group>

						<div class="flex gap-2">
							<Button type="submit" variant="destructive">Delete organization</Button>
							<Button type="button" variant="ghost" onclick={() => (showDeleteConfirm = false)}>
								Cancel
							</Button>
						</div>
					</form>
				</div>
			{/if}
		</Card.Content>
	</Card.Root>
</div>
