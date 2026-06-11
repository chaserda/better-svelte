<script lang="ts">
	import { enhance } from '$app/forms';

	const ROLES = ['member', 'admin', 'owner'] as const;

	type Props = { memberId: string; role: string; userId: string; currentUserId: string };
	let { memberId, role, userId, currentUserId }: Props = $props();

	const canEdit = $derived(role !== 'owner' && userId !== currentUserId);

	const badgeClass = (r: string) =>
		r === 'owner'
			? 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/20'
			: r === 'admin'
				? 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20'
				: 'bg-muted text-muted-foreground ring-border';
</script>

{#if canEdit}
	<form method="POST" action="?/updateRole" use:enhance class="flex items-center">
		<input type="hidden" name="memberId" value={memberId} />
		<select
			name="role"
			onchange={(e) => (e.currentTarget as HTMLSelectElement).form?.requestSubmit()}
			class="inline-flex cursor-pointer items-center rounded-md border-0 bg-background px-2 py-0.5 text-xs font-medium ring-1 ring-inset focus-visible:outline-none {badgeClass(
				role
			)}"
		>
			{#each ROLES as r}
				<option value={r} selected={role === r}>{r}</option>
			{/each}
		</select>
	</form>
{:else}
	<span
		class="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset {badgeClass(
			role
		)}"
	>
		{role}
	</span>
{/if}
