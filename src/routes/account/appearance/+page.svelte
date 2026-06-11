<script lang="ts">
	import MonitorIcon from '@lucide/svelte/icons/monitor';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import SunIcon from '@lucide/svelte/icons/sun';
	import { setMode, userPrefersMode } from 'mode-watcher';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';

	const options = [
		{ value: 'light', label: 'Light', icon: SunIcon },
		{ value: 'dark', label: 'Dark', icon: MoonIcon },
		{ value: 'system', label: 'System', icon: MonitorIcon }
	] as const;
</script>

<svelte:head>
	<title>Appearance | Account | Better Svelte</title>
</svelte:head>

<Card.Root>
	<Card.Content>
		<Field.Set>
			<Field.Legend>
				Appearance
				<Field.Description>Choose how Better Svelte looks to you.</Field.Description>
			</Field.Legend>

			<Field.Field>
				<Field.Label>Theme</Field.Label>
				<div class="flex gap-3">
					{#each options as option}
						{@const active = userPrefersMode.current === option.value}
						<button
							type="button"
							onclick={() => setMode(option.value)}
							class="flex flex-1 flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition-colors
								{active
								? 'border-foreground text-foreground'
								: 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'}"
						>
							<option.icon class="size-5" />
							{option.label}
						</button>
					{/each}
				</div>
			</Field.Field>
		</Field.Set>
	</Card.Content>
</Card.Root>
