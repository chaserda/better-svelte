<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from '$lib/components/ui/sonner';

	let { children } = $props();
</script>

<ModeWatcher defaultMode="system" />
<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
<Toaster />
