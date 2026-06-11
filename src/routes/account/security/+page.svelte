<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();

	let showDeleteConfirm = $state(false);
</script>

<div class="flex flex-col gap-6">
	<!-- Change password -->
	<Card.Root>
		<Card.Content>
			<Field.Set>
				<Field.Legend>
					Change password
					<Field.Description>Update your password to keep your account secure.</Field.Description>
				</Field.Legend>

				<form method="POST" action="?/changePassword" use:enhance class="flex flex-col gap-4">
					{#if form?.passwordError}
						<Field.Error>{form.passwordError}</Field.Error>
					{/if}
					{#if form?.passwordSuccess}
						<p class="text-sm text-green-600 dark:text-green-400">Password changed successfully.</p>
					{/if}

					<Field.Group>
						<Field.Field>
							<Field.Label for="currentPassword">Current password</Field.Label>
							<Input id="currentPassword" name="currentPassword" type="password" required />
						</Field.Field>

						<Field.Field>
							<Field.Label for="newPassword">New password</Field.Label>
							<Input id="newPassword" name="newPassword" type="password" required />
						</Field.Field>

						<Field.Field>
							<Field.Label for="confirmPassword">Confirm new password</Field.Label>
							<Input id="confirmPassword" name="confirmPassword" type="password" required />
						</Field.Field>
					</Field.Group>

					<div>
						<Button type="submit">Change password</Button>
					</div>
				</form>
			</Field.Set>
		</Card.Content>
	</Card.Root>

	<!-- Delete account -->
	<Card.Root class="border-destructive/40">
		<Card.Content>
			<Field.Set>
				<Field.Legend class="text-destructive">
					Delete account
					<Field.Description>
						Permanently delete your account and all associated data. This action cannot be undone.
					</Field.Description>
				</Field.Legend>

				{#if !showDeleteConfirm}
					<div>
						<Button variant="destructive" onclick={() => (showDeleteConfirm = true)}>
							Delete account
						</Button>
					</div>
				{:else}
					<div
						class="flex flex-col gap-4 rounded-lg border border-destructive/40 bg-destructive/5 p-4"
					>
						<p class="text-sm font-medium">Enter your password to confirm account deletion.</p>

						<form method="POST" action="?/deleteAccount" use:enhance class="flex flex-col gap-4">
							{#if form?.deleteError}
								<Field.Error>{form.deleteError}</Field.Error>
							{/if}

							<Field.Field>
								<Field.Label for="deletePassword">Password</Field.Label>
								<Input id="deletePassword" name="password" type="password" required />
							</Field.Field>

							<div class="flex gap-2">
								<Button type="submit" variant="destructive">Yes, delete my account</Button>
								<Button type="button" variant="ghost" onclick={() => (showDeleteConfirm = false)}>
									Cancel
								</Button>
							</div>
						</form>
					</div>
				{/if}
			</Field.Set>
		</Card.Content>
	</Card.Root>
</div>
