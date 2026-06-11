<script lang="ts">
	import { LayoutDashboardIcon, Settings2Icon, BoxIcon } from '@lucide/svelte';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import MainNavContent from './main-nav-content.svelte';
	import MainNavUser from './main-nav-user.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		user,
		memberRole,
		...restProps
	}: {
		user: { name: string; email: string; avatar?: string };
		memberRole: string;
	} & ComponentProps<typeof Sidebar.Root> = $props();

	const canAccessSettings = $derived(memberRole === 'admin' || memberRole === 'owner');

	const navMain = $derived([
		{ title: 'Dashboard', url: '/dashboard', icon: LayoutDashboardIcon },
		...(canAccessSettings
			? [{ title: 'Settings', url: '/settings/organization', icon: Settings2Icon }]
			: [])
	]);
</script>

<Sidebar.Root bind:ref collapsible="icon" {...restProps}>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton size="lg">
					{#snippet child({ props })}
						<a href="/dashboard" {...props}>
							<div
								class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
							>
								<BoxIcon class="size-8" />
							</div>
							<div class="grid flex-1 text-start text-xl leading-tight">
								<span class="truncate font-bold">Better Svelte</span>
							</div>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Header>
	<Sidebar.Content>
		<MainNavContent items={navMain} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<MainNavUser {user} />
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>
