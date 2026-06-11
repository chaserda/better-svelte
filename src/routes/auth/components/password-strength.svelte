<script lang="ts">
	import { cn } from '$lib/utils';

	let { value = '' }: { value?: string } = $props();

	const checks = [
		{ label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
		{ label: 'Uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
		{ label: 'Lowercase letter', test: (p: string) => /[a-z]/.test(p) },
		{ label: 'Number', test: (p: string) => /[0-9]/.test(p) },
		{ label: 'Special character', test: (p: string) => /[^A-Za-z0-9]/.test(p) }
	];

	const score = $derived(value ? checks.filter((c) => c.test(value)).length : 0);

	const label = $derived(
		score === 0 ? '' : score <= 2 ? 'Weak' : score <= 3 ? 'Fair' : score === 4 ? 'Good' : 'Strong'
	);

	function segmentColor(index: number) {
		if (score === 0 || index >= score) return 'bg-border';
		if (score <= 2) return 'bg-red-500';
		if (score === 3) return 'bg-amber-400';
		if (score === 4) return 'bg-blue-500';
		return 'bg-green-500';
	}
</script>

{#if value.length > 0}
	<div class="mt-2 space-y-2">
		<div class="flex items-center gap-1.5">
			{#each checks as _, i}
				<div
					class={cn('h-1 flex-1 rounded-full transition-colors duration-300', segmentColor(i))}
				></div>
			{/each}
			<span class="ml-1 min-w-[44px] text-right text-xs font-medium text-muted-foreground">
				{label}
			</span>
		</div>
	</div>
{/if}
