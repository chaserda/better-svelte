<script lang="ts">
	type Props = { role: string };
	let { role }: Props = $props();

	const badgeClass = (r: string) =>
		r === 'owner'
			? 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/20'
			: r === 'admin'
				? 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20'
				: 'bg-muted text-muted-foreground ring-border';
</script>

<span
	class="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset {badgeClass(
		role
	)}"
>
	{role}
</span>
