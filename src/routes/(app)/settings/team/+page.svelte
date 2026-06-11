<script lang="ts">
	import type { ColumnDef } from '@tanstack/table-core';
	import * as Card from '$lib/components/ui/card';
	import { DataTable, renderComponent } from '$lib/components/ui/data-table/index.js';
	import type { ActionData, PageData } from './$types';
	import { TeamActionsCell, TeamMemberCell, TeamRoleCell } from './components';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	type Member = PageData['members'][number];

	const columns: ColumnDef<Member>[] = [
		{
			id: 'name',
			accessorFn: (m) => m.user.name,
			header: 'Member',
			cell: ({ row }) =>
				renderComponent(TeamMemberCell, {
					name: row.original.user.name,
					image: row.original.user.image
				})
		},
		{
			id: 'email',
			accessorFn: (m) => m.user.email,
			header: 'Email',
			cell: ({ row }) => row.original.user.email
		},
		{
			accessorKey: 'role',
			header: 'Role',
			cell: ({ row }) =>
				renderComponent(TeamRoleCell, {
					memberId: row.original.id,
					role: row.original.role,
					userId: row.original.userId,
					currentUserId: data.user.id
				})
		},
		{
			id: 'joined',
			accessorFn: (m) => new Date(m.createdAt).getTime(),
			header: 'Joined',
			cell: ({ row }) =>
				new Date(row.original.createdAt).toLocaleDateString('en-US', {
					month: 'short',
					day: 'numeric',
					year: 'numeric'
				})
		},
		{
			id: 'actions',
			header: '',
			cell: ({ row }) =>
				renderComponent(TeamActionsCell, {
					memberId: row.original.id,
					role: row.original.role,
					userId: row.original.userId,
					currentUserId: data.user.id
				}),
			enableSorting: false,
			enableHiding: false
		}
	];
</script>

<svelte:head>
	<title>Members | Settings | Better Svelte</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<div>
			<Card.Title>Organization Members</Card.Title>
			<Card.Description>Manage your organization members and their roles.</Card.Description>
		</div>
	</Card.Header>
	<Card.Content>
		{#if form?.action === 'updateRole' && form?.error}
			<p class="text-sm text-destructive">{form.error}</p>
		{/if}
		{#if form?.action === 'remove' && form?.error}
			<p class="text-sm text-destructive">{form.error}</p>
		{/if}

		<DataTable
			data={data.members}
			{columns}
			filterColumn="name"
			filterPlaceholder="Search members…"
		/>
	</Card.Content>
</Card.Root>
