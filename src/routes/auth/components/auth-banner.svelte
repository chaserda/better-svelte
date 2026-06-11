<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Variant = 'default' | 'error' | 'success';

	let { variant = 'default', children }: { variant?: Variant; children: Snippet } = $props();

	const variantClass: Record<Variant, string> = {
		default: 'border-gray-500/20 bg-gray-500/10 text-gray-400',
		error: 'border-red-500/20 bg-red-500/10 text-red-400',
		success: 'border-green-500/20 bg-green-500/10 text-green-400'
	};
</script>

<div class={cn('rounded-2xl border px-4 py-3 text-sm', variantClass[variant])}>
	{@render children()}
</div>
