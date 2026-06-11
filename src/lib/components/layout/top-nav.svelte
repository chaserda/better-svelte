<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { signOut } from '$lib/authClient';
	import { Button } from '$lib/components/ui/button';

	let { user = null }: { user?: object | null } = $props();

	async function handleSignOut() {
		await signOut({
			fetchOptions: {
				onSuccess: async () => {
					await invalidateAll();
					goto('/');
				}
			}
		});
	}

	const linkClass = 'text-sm text-muted-foreground transition hover:text-foreground';
</script>

<header class="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
		<a href="/" class="text-lg font-semibold text-foreground">Better Svelte</a>
		<nav class="flex items-center gap-6">
			{#if user}
				<a href="/dashboard" class={linkClass}>Dashboard</a>
				<a href="/account/general" class={linkClass}>My Account</a>
				<Button onclick={handleSignOut}>Logout</Button>
			{:else}
				<Button href="/auth/signup">Get started</Button>
			{/if}
		</nav>
	</div>
</header>
