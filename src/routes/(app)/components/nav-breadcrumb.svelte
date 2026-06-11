<script lang="ts">
	import { page } from '$app/state';
	import * as Breadcrumb from '$lib/components/ui/breadcrumb/index.js';

	const segmentLabels: Record<string, string> = {
		dashboard: 'Dashboard',
		settings: 'Settings',
	};

	const breadcrumbs = $derived.by(() => {
		const parts = page.url.pathname.split('/').filter(Boolean);
		return parts.map((segment, i) => {
			let label = segmentLabels[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1);
			if (i === parts.length - 1 && (page.data as Record<string, unknown>).member) {
				const member = (page.data as { member?: { user?: { name?: string } } }).member;
				if (member?.user?.name) label = member.user.name;
			}
			return {
				label,
				href: '/' + parts.slice(0, i + 1).join('/'),
				isLast: i === parts.length - 1
			};
		});
	});
</script>

<Breadcrumb.Root>
	<Breadcrumb.List>
		{#each breadcrumbs as crumb, i}
			{#if i > 0}
				<Breadcrumb.Separator class="hidden md:block" />
			{/if}
			<Breadcrumb.Item class={i < breadcrumbs.length - 1 ? 'hidden md:block' : ''}>
				{#if crumb.isLast}
					<Breadcrumb.Page>{crumb.label}</Breadcrumb.Page>
				{:else}
					<Breadcrumb.Link href={crumb.href}>{crumb.label}</Breadcrumb.Link>
				{/if}
			</Breadcrumb.Item>
		{/each}
	</Breadcrumb.List>
</Breadcrumb.Root>
