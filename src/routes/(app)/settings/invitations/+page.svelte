<script lang="ts">
	import PlusIcon from '@lucide/svelte/icons/plus';
	import type { ColumnDef } from '@tanstack/table-core';
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card';
	import { DataTable, renderComponent } from '$lib/components/ui/data-table/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import * as Sheet from '$lib/components/ui/sheet/index.js';
	import type { ActionData, PageServerData } from './$types';
	import { InvitationActionsCell, InvitationRoleCell } from './components';

	let { data, form }: { data: PageServerData; form: ActionData } = $props();

	type Invitation = PageServerData['invitations'][number];

	const pending = $derived(data.invitations.filter((i) => i.status === 'pending'));

	let sheetOpen = $state(false);

	function isExpired(expiresAt: string | Date) {
		return new Date(expiresAt) < new Date();
	}

	const columns: ColumnDef<Invitation>[] = [
		{
			accessorKey: 'email',
			header: 'Email',
			cell: ({ row }) => row.original.email
		},
		{
			accessorKey: 'role',
			header: 'Role',
			cell: ({ row }) => renderComponent(InvitationRoleCell, { role: row.original.role }),
			enableSorting: false
		},
		{
			id: 'expires',
			accessorFn: (inv) => new Date(inv.expiresAt).getTime(),
			header: 'Expires',
			cell: ({ row }) => {
				const expired = isExpired(row.original.expiresAt);
				return expired
					? 'Expired'
					: new Date(row.original.expiresAt).toLocaleDateString('en-US', {
							month: 'short',
							day: 'numeric',
							year: 'numeric'
						});
			}
		},
		{
			id: 'actions',
			header: '',
			cell: ({ row }) => renderComponent(InvitationActionsCell, { invitationId: row.original.id }),
			enableSorting: false,
			enableHiding: false
		}
	];
</script>

<svelte:head>
	<title>Invitations | Settings | Better Svelte</title>
</svelte:head>

<Sheet.Root bind:open={sheetOpen}>
	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between">
			<div>
				<Card.Title>Team Invitations</Card.Title>
				<Card.Description>Manage your team invitations and their roles.</Card.Description>
			</div>
			<Sheet.Trigger>
				{#snippet child({ props })}
					<Button {...props} size="sm">
						<PlusIcon class="mr-2 size-4" />
						Invite Member
					</Button>
				{/snippet}
			</Sheet.Trigger>
		</Card.Header>
		<Card.Content>
			{#if form?.action === 'invite' && form?.error}
				<p class="mb-4 text-sm text-destructive">{form.error}</p>
			{/if}
			<DataTable
				data={pending}
				{columns}
				filterColumn="email"
				filterPlaceholder="Search invitations…"
			/>
		</Card.Content>
	</Card.Root>

	<Sheet.Content side="right">
		<Sheet.Header>
			<Sheet.Title>Invite Member</Sheet.Title>
			<Sheet.Description>Send an invitation to a new team member.</Sheet.Description>
		</Sheet.Header>
		<form
			method="POST"
			action="?/invite"
			class="flex flex-col gap-4 px-4 py-6"
			use:enhance={() => {
				return ({ result, update }) => {
					if (result.type === 'success') {
						sheetOpen = false;
					}
					update();
				};
			}}
		>
			<div class="flex flex-col gap-2">
				<Label for="email">Email address</Label>
				<Input id="email" name="email" type="email" placeholder="colleague@example.com" required />
			</div>
			<div class="flex flex-col gap-2">
				<Label for="role">Role</Label>
				<select
					id="role"
					name="role"
					class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
				>
					<option value="member">Member</option>
					<option value="admin">Admin</option>
					<option value="owner">Owner</option>
				</select>
			</div>
			<Sheet.Footer class="px-0 pt-2">
				<Sheet.Close>
					{#snippet child({ props })}
						<Button {...props} type="button" variant="outline">Cancel</Button>
					{/snippet}
				</Sheet.Close>
				<Button type="submit">Send Invitation</Button>
			</Sheet.Footer>
		</form>
	</Sheet.Content>
</Sheet.Root>
