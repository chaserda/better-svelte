<script lang="ts">
	import CameraIcon from '@lucide/svelte/icons/camera';
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import * as Avatar from '$lib/components/ui/avatar/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let name = $state(untrack(() => data.user.name));
	$effect(() => {
		name = data.user.name;
	});
	let fileInput: HTMLInputElement;
	let previewUrl = $state<string | null>(null);
	let avatarForm: HTMLFormElement;

	const initials = $derived(
		data.user.name
			.split(' ')
			.map((n: string) => n[0])
			.join('')
			.toUpperCase()
			.slice(0, 2)
	);

	function onFileChange(e: Event) {
		const file = (e.target as HTMLInputElement).files?.[0];
		if (!file) return;
		previewUrl = URL.createObjectURL(file);
		avatarForm.requestSubmit();
	}
</script>

<div class="flex flex-col gap-6">
	<Card.Root>
		<Card.Content>
			<Field.Set>
				<Field.Legend
					>Profile<Field.Description>Update your display name and profile photo.</Field.Description
					></Field.Legend
				>
				<form
					bind:this={avatarForm}
					method="POST"
					action="?/uploadAvatar"
					enctype="multipart/form-data"
					use:enhance={() => {
						return ({ update }) => update({ reset: false });
					}}
					class="flex items-center gap-4"
				>
					<button
						type="button"
						onclick={() => fileInput.click()}
						class="group relative cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
						aria-label="Upload avatar"
					>
						<Avatar.Root class="size-20">
							{#if previewUrl || data.user.image}
								<Avatar.Image src={previewUrl ?? data.user.image} alt={data.user.name} />
							{/if}
							<Avatar.Fallback class="text-lg">{initials}</Avatar.Fallback>
						</Avatar.Root>
						<div
							class="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity group-hover:opacity-100"
						>
							<CameraIcon class="size-5 text-white" />
						</div>
					</button>

					<input
						bind:this={fileInput}
						type="file"
						name="avatar"
						accept="image/jpeg,image/png,image/gif,image/webp"
						class="hidden"
						onchange={onFileChange}
					/>

					<div class="flex flex-col gap-1">
						<Button type="button" variant="outline" size="sm" onclick={() => fileInput.click()}>
							Upload photo
						</Button>
						<Field.Description>JPEG, PNG, GIF or WebP. Max 5MB.</Field.Description>
						{#if form?.avatarError}
							<Field.Error>{form.avatarError}</Field.Error>
						{/if}
						{#if form?.avatarSuccess}
							<p class="text-xs text-green-600 dark:text-green-400">Avatar updated.</p>
						{/if}
					</div>
				</form>

				<form method="POST" action="?/updateProfile" use:enhance class="flex flex-col gap-4">
					{#if form?.profileError}
						<Field.Error>{form.profileError}</Field.Error>
					{/if}
					{#if form?.profileSuccess}
						<p class="text-sm text-green-600 dark:text-green-400">Profile updated successfully.</p>
					{/if}

					<Field.Group>
						<Field.Field>
							<Field.Label for="name">Name</Field.Label>
							<Input id="name" name="name" bind:value={name} required />
						</Field.Field>

						<Field.Field>
							<Field.Label for="email">Email</Field.Label>
							<Input id="email" value={data.user.email} disabled class="text-muted-foreground" />
							<Field.Description>Email cannot be changed at this time.</Field.Description>
						</Field.Field>
					</Field.Group>

					<div>
						<Button type="submit">Save changes</Button>
					</div>
				</form>
			</Field.Set>
		</Card.Content>
	</Card.Root>
</div>
