<script lang="ts">
	import BuildingIcon from '@lucide/svelte/icons/building-2';
	import MailIcon from '@lucide/svelte/icons/mail';
	import { enhance } from '$app/forms';
	import * as Avatar from '$lib/components/ui/avatar/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';
	import * as Item from '$lib/components/ui/item/index.js';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	function roleLabel(role: string) {
		return role.charAt(0).toUpperCase() + role.slice(1);
	}
</script>

<div class="flex flex-col gap-6">
	<!-- Pending invitations -->
	{#if data.invitations.length > 0}
		<Card.Root>
			<Card.Content>
				<Field.Set>
					<Field.Legend>
						Pending invitations
						<Field.Description>Organizations you've been invited to join.</Field.Description>
					</Field.Legend>

					{#if form?.error}
						<Field.Error>{form.error}</Field.Error>
					{/if}

					<Item.Group>
						{#each data.invitations as invite}
							<Item.Root variant="outline">
								<Item.Media variant="icon">
									<MailIcon class="size-4 text-muted-foreground" />
								</Item.Media>
								<Item.Content>
									<Item.Title>{invite.orgName}</Item.Title>
									<Item.Description>
										Invited by {invite.inviterName} ·
										<span class="capitalize">{invite.role ?? 'member'}</span>
									</Item.Description>
								</Item.Content>
								<Item.Actions>
									<form method="POST" action="?/decline" use:enhance>
										<input type="hidden" name="invitationId" value={invite.id} />
										<Button type="submit" variant="ghost" size="sm">Decline</Button>
									</form>
									<form method="POST" action="?/accept" use:enhance>
										<input type="hidden" name="invitationId" value={invite.id} />
										<input type="hidden" name="orgSlug" value={invite.orgSlug} />
										<Button type="submit" size="sm">Accept</Button>
									</form>
								</Item.Actions>
							</Item.Root>
						{/each}
					</Item.Group>
				</Field.Set>
			</Card.Content>
		</Card.Root>
	{/if}

	<!-- Memberships -->
	<Card.Root>
		<Card.Header>
			<div class="flex items-center justify-between">
				<div>
					<Card.Title>Your organizations</Card.Title>
					<Card.Description>Organizations you're a member of.</Card.Description>
				</div>
				<Button variant="outline" size="sm" href="/onboarding?create=true">
					Create organization
				</Button>
			</div>
		</Card.Header>
		<Card.Content>
			{#if data.organizations.length === 0}
				<div class="flex flex-col items-center gap-3 py-8 text-center">
					<div class="flex size-12 items-center justify-center rounded-full bg-muted">
						<BuildingIcon class="size-5 text-muted-foreground" />
					</div>
					<p class="text-sm text-muted-foreground">You're not a member of any organizations yet.</p>
				</div>
			{:else}
				<Item.Group>
					{#each data.organizations as org}
						<Item.Root variant="outline">
							<Item.Media variant="image">
								<Avatar.Root class="size-full rounded-none">
									{#if org.logo}
										<Avatar.Image src={org.logo} alt={org.name} />
									{/if}
									<Avatar.Fallback class="rounded-none text-xs">
										{org.name.slice(0, 2).toUpperCase()}
									</Avatar.Fallback>
								</Avatar.Root>
							</Item.Media>
							<Item.Content>
								<Item.Title>{org.name}</Item.Title>
								<Item.Description>/{org.slug}</Item.Description>
							</Item.Content>
							<Item.Actions>
								<form method="POST" action="?/open" use:enhance>
									<input type="hidden" name="organizationId" value={org.id} />
									<Button type="submit" variant="ghost" size="sm">Open</Button>
								</form>
							</Item.Actions>
						</Item.Root>
					{/each}
				</Item.Group>
			{/if}
		</Card.Content>
	</Card.Root>
</div>
