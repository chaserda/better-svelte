<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar/index.js';

	type Props = { name: string; image: string | null | undefined };
	let { name, image }: Props = $props();

	const initials = (n: string) =>
		n
			.split(' ')
			.map((s) => s[0])
			.slice(0, 2)
			.join('')
			.toUpperCase();
</script>

<div class="flex items-center gap-3">
	<Avatar.Root class="size-8">
		{#if image}
			<Avatar.Image src={image} alt={name} />
		{/if}
		<Avatar.Fallback class="text-xs">{initials(name)}</Avatar.Fallback>
	</Avatar.Root>
	<span class="font-medium">{name}</span>
</div>
