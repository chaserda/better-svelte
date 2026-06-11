<script lang="ts">
	import ThemeToggle from '$lib/components/layout/theme-toggle.svelte';
	import { Separator } from '$lib/components/ui/separator/index.js';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import type { LayoutServerData } from './$types';
	import MainNav from './components/main-nav.svelte';
	import NavBreadcrumb from './components/nav-breadcrumb.svelte';

	let { data, children }: { data: LayoutServerData; children: import('svelte').Snippet } = $props();
</script>

<Sidebar.Provider>
	<MainNav user={data.user} memberRole={data.memberRole} />
	<Sidebar.Inset>
		<header class="flex h-16 shrink-0 items-center justify-between gap-2">
			<div class="flex items-center gap-2 px-4">
				<Sidebar.Trigger class="-ms-1" />
				<Separator orientation="vertical" class="me-2 data-[orientation=vertical]:h-4" />
				<NavBreadcrumb />
			</div>
			<div class="flex items-center gap-1 px-4">
				<ThemeToggle />
			</div>
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
			{@render children()}
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
