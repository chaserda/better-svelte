<script lang="ts">
	import type RefreshCcwIcon from '@lucide/svelte/icons/refresh-ccw';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Empty from '$lib/components/ui/empty/index.js';

	let {
		title,
		description,
		icon,
		buttonIcon,
		buttonText
	}: {
		title: string;
		description: string;
		icon: typeof RefreshCcwIcon;
		buttonIcon?: typeof RefreshCcwIcon;
		buttonText?: string;
	} = $props();
</script>

<Empty.Root class="h-full">
	<Empty.Header>
		<Empty.Media variant="icon">
			{@const Icon = icon}
			<Icon />
		</Empty.Media>
		<Empty.Title>{title}</Empty.Title>
		<Empty.Description>{description}</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		{#if buttonText}
			<Button variant="outline" size="sm">
				{#if buttonIcon}
					{@const ButtonIcon = buttonIcon}
					<ButtonIcon />
				{/if}
				{buttonText}
			</Button>
		{/if}
	</Empty.Content>
</Empty.Root>
