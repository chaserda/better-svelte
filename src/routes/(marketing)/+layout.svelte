<script lang="ts">
	import TopNav from '$lib/components/layout/top-nav.svelte';
	import type { LayoutServerData } from './$types';

	let { data, children }: { data: LayoutServerData; children: import('svelte').Snippet } = $props();
</script>

<TopNav user={data.user} />

{@render children()}
