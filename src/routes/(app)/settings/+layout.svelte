<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import * as Tabs from '$lib/components/ui/tabs';

	let { children, data }: { children: import('svelte').Snippet; data: { memberRole: string } } =
		$props();

	const allTabs = [
		{ label: 'Organization', href: '/settings/organization' },
		{ label: 'Team', href: '/settings/team' },
		{ label: 'Invitations', href: '/settings/invitations' },
		{ label: 'Security', href: '/settings/security', ownerOnly: true }
	];

	const tabs = $derived(allTabs.filter((t) => !t.ownerOnly || data.memberRole === 'owner'));

	const activeTab = $derived(
		tabs.find((t) => page.url.pathname.startsWith(t.href))?.href ?? tabs[0].href
	);
</script>

<div class="flex flex-col gap-6">
	<div>
		<h1 class="text-2xl font-semibold tracking-tight">Settings</h1>
		<p class="text-sm text-muted-foreground">Manage your organization settings.</p>
	</div>

	<Tabs.Root class="gap-6" value={activeTab} onValueChange={(v) => goto(v)}>
		<div class="w-full overflow-x-auto">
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
