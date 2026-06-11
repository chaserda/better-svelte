<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';

	type Props = { memberId: string; role: string; userId: string; currentUserId: string };
	let { memberId, role, userId, currentUserId }: Props = $props();

	const canRemove = $derived(role !== 'owner' && userId !== currentUserId);
</script>

{#if canRemove}
	<form method="POST" action="?/remove" use:enhance class="flex justify-end">
		<input type="hidden" name="memberId" value={memberId} />
		<Button
			type="submit"
			variant="ghost"
			size="sm"
			class="text-destructive hover:bg-destructive/10 hover:text-destructive"
		>
			Remove
		</Button>
	</form>
{/if}
