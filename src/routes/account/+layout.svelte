<script lang="ts">
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import TopNav from '$lib/components/layout/top-nav.svelte';
	import * as Tabs from '$lib/components/ui/tabs';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();

	const tabs = [
		{ label: 'General', href: '/account/general' },
		{ label: 'Organizations', href: '/account/organizations' },
		{ label: 'Sign-In Methods', href: '/account/sign-in-methods' },
		{ label: 'Sessions', href: '/account/sessions' },
		{ label: 'Appearance', href: '/account/appearance' },
		{ label: 'Security', href: '/account/security' }
	];

	const activeTab = $derived(
		tabs.find((t) => page.url.pathname.startsWith(t.href))?.href ?? tabs[0].href
	);
</script>

<div class="flex min-h-svh flex-col">
	<TopNav user={data.user} />
	<main class="flex flex-1 flex-col px-6 py-8">
		<div class="mx-auto flex w-full max-w-2xl flex-col gap-6">
			<div>
				<h1 class="text-2xl font-semibold tracking-tight">My Account</h1>
				<p class="text-sm text-muted-foreground">Manage your personal account settings.</p>
			</div>

			<Tabs.Root class="gap-6" value={activeTab} onValueChange={(v) => goto(v)}>
				<!-- pill style on mobile -->
				<div class="w-full overflow-x-auto overflow-y-hidden md:hidden">
					<Tabs.List class="min-w-max justify-start">
						{#each tabs as tab}
							<Tabs.Trigger value={tab.href}>{tab.label}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</div>
				<!-- line style on desktop -->
				<div class="hidden w-full overflow-x-auto overflow-y-hidden md:block">
					<Tabs.List variant="line" class="min-w-max justify-start">
						{#each tabs as tab}
							<Tabs.Trigger value={tab.href}>{tab.label}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</div>
				<Tabs.Content value={activeTab}>
					{@render children()}
				</Tabs.Content>
			</Tabs.Root>
		</div>
	</main>
</div>
