<script lang="ts">
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';

	type Props = { invitationId: string };
	let { invitationId }: Props = $props();
</script>

<form method="POST" action="?/cancel" use:enhance class="flex justify-end">
	<input type="hidden" name="invitationId" value={invitationId} />
	<Button
		type="submit"
		variant="ghost"
		size="sm"
		class="text-destructive hover:bg-destructive/10 hover:text-destructive"
	>
		Cancel
	</Button>
</form>
