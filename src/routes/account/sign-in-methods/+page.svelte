<script lang="ts">
	import FingerprintIcon from '@lucide/svelte/icons/fingerprint';
	import KeyRoundIcon from '@lucide/svelte/icons/key-round';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import Trash2Icon from '@lucide/svelte/icons/trash-2';
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { authClient } from '$lib/authClient';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import * as Item from '$lib/components/ui/item/index.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let addingPasskey = $state(false);
	let passkeyName = $state('');
	let passkeyError = $state('');

	function providerLabel(providerId: string) {
		const labels: Record<string, string> = {
			credential: 'Email & Password',
			google: 'Google',
			github: 'GitHub',
			discord: 'Discord',
			microsoft: 'Microsoft'
		};
		return labels[providerId] ?? providerId.charAt(0).toUpperCase() + providerId.slice(1);
	}

	function providerDescription(providerId: string) {
		const descriptions: Record<string, string> = {
			credential: 'Sign in with your email address and password.',
			google: 'Sign in with your Google account.',
			github: 'Sign in with your GitHub account.',
			discord: 'Sign in with your Discord account.',
			microsoft: 'Sign in with your Microsoft account.'
		};
		return descriptions[providerId] ?? 'Third-party sign in method.';
	}

	async function registerPasskey() {
		passkeyError = '';
		const { error } = await authClient.passkey.addPasskey({
			name: passkeyName.trim() || undefined
		});
		if (error) {
			passkeyError = error.message ?? 'Failed to register passkey.';
		} else {
			passkeyName = '';
			addingPasskey = false;
			await invalidateAll();
		}
	}
</script>

<div class="flex flex-col gap-6">
	<!-- Sign-in methods -->
	<Card.Root>
		<Card.Content>
			<Field.Set>
				<Field.Legend>
					Sign-in methods
					<Field.Description>Ways you can sign in to your account.</Field.Description>
				</Field.Legend>

				{#if data.accounts.length === 0}
					<div class="flex flex-col items-center gap-3 py-8 text-center">
						<div class="flex size-12 items-center justify-center rounded-full bg-muted">
							<KeyRoundIcon class="size-5 text-muted-foreground" />
						</div>
						<p class="text-sm text-muted-foreground">No sign in methods found.</p>
					</div>
				{:else}
					<Item.Group>
						{#each data.accounts as account}
							<Item.Root variant="outline">
								<Item.Media variant="icon">
									<ShieldCheckIcon class="size-4 text-muted-foreground" />
								</Item.Media>
								<Item.Content>
									<Item.Title>{providerLabel(account.providerId)}</Item.Title>
									<Item.Description>{providerDescription(account.providerId)}</Item.Description>
								</Item.Content>
								<Item.Actions>
									<span
										class="rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-400"
									>
										Active
									</span>
								</Item.Actions>
							</Item.Root>
						{/each}
					</Item.Group>
				{/if}
			</Field.Set>
		</Card.Content>
	</Card.Root>

	<!-- Passkeys -->
	<Card.Root>
		<Card.Header>
			<div class="flex items-center justify-between">
				<div>
					<Card.Title>Passkeys</Card.Title>
					<Card.Description>Sign in with Face ID, Touch ID, or a security key.</Card.Description>
				</div>
				{#if !addingPasskey}
					<Button variant="outline" size="sm" onclick={() => (addingPasskey = true)}>
						<PlusIcon class="size-4" />
						Add passkey
					</Button>
				{/if}
			</div>
		</Card.Header>
		<Card.Content class="flex flex-col gap-4">
			{#if addingPasskey}
				<div class="flex flex-col gap-3 rounded-lg border p-4">
					<Field.Field>
						<Field.Label for="passkey-name">
							Passkey name <span class="text-muted-foreground">(optional)</span>
						</Field.Label>
						<Input id="passkey-name" bind:value={passkeyName} placeholder="e.g. MacBook Touch ID" />
					</Field.Field>
					{#if passkeyError}
						<Field.Error>{passkeyError}</Field.Error>
					{/if}
					<div class="flex gap-2">
						<Button size="sm" onclick={registerPasskey}>Register passkey</Button>
						<Button
							size="sm"
							variant="outline"
							onclick={() => {
								addingPasskey = false;
								passkeyName = '';
								passkeyError = '';
							}}
						>
							Cancel
						</Button>
					</div>
				</div>
			{/if}

			{#if data.passkeys.length > 0}
				<Item.Group>
					{#each data.passkeys as pk (pk.id)}
						<Item.Root variant="outline">
							<Item.Media variant="icon">
								<FingerprintIcon class="size-4 text-muted-foreground" />
							</Item.Media>
							<Item.Content>
								<Item.Title>{pk.name ?? 'Passkey'}</Item.Title>
								<Item.Description class="capitalize">
									{pk.deviceType}{pk.backedUp ? ' · backed up' : ''}
									{#if pk.createdAt}
										· Added {new Date(pk.createdAt).toLocaleDateString('en-US', {
											month: 'short',
											day: 'numeric',
											year: 'numeric'
										})}
									{/if}
								</Item.Description>
							</Item.Content>
							<Item.Actions>
								<form method="POST" action="?/deletePasskey" use:enhance>
									<input type="hidden" name="id" value={pk.id} />
									<Button
										type="submit"
										variant="ghost"
										size="sm"
										class="text-destructive hover:bg-destructive/10 hover:text-destructive"
									>
										<Trash2Icon class="size-4" />
									</Button>
								</form>
							</Item.Actions>
						</Item.Root>
					{/each}
				</Item.Group>
			{:else if !addingPasskey}
				<div
					class="flex flex-col items-center gap-3 rounded-lg border border-dashed py-10 text-center"
				>
					<FingerprintIcon class="size-8 text-muted-foreground/50" />
					<p class="text-sm text-muted-foreground">No passkeys registered yet.</p>
				</div>
			{/if}
		</Card.Content>
	</Card.Root>
</div>
