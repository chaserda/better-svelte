<script lang="ts">
	let { children } = $props();
</script>

<svelte:head>
	<title>Onboarding | Better Svelte</title>
</svelte:head>

<div class="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
	<div class="flex w-full max-w-sm flex-col gap-6">
		<a href="/" class="flex items-center self-center font-medium">Better Svelte</a>
		<div class="flex flex-col gap-6">
			{@render children()}
		</div>
	</div>
</div>
