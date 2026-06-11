<script lang="ts">
	import GlobeIcon from '@lucide/svelte/icons/globe';
	import MonitorIcon from '@lucide/svelte/icons/monitor';
	import SmartphoneIcon from '@lucide/svelte/icons/smartphone';
	import { enhance } from '$app/forms';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Field from '$lib/components/ui/field/index.js';
	import * as Item from '$lib/components/ui/item/index.js';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	function deviceIcon(userAgent: string | null | undefined) {
		if (!userAgent) return GlobeIcon;
		const ua = userAgent.toLowerCase();
		if (ua.includes('mobile') || ua.includes('iphone') || ua.includes('android'))
			return SmartphoneIcon;
		return MonitorIcon;
	}

	function deviceLabel(userAgent: string | null | undefined) {
		if (!userAgent) return 'Unknown device';
		if (/iphone/i.test(userAgent)) return 'iPhone';
		if (/ipad/i.test(userAgent)) return 'iPad';
		if (/android/i.test(userAgent)) return 'Android';
		if (/windows/i.test(userAgent)) return 'Windows';
		if (/macintosh|mac os/i.test(userAgent)) return 'Mac';
		if (/linux/i.test(userAgent)) return 'Linux';
		return 'Unknown device';
	}

	function browserLabel(userAgent: string | null | undefined) {
		if (!userAgent) return '';
		if (/edg\//i.test(userAgent)) return 'Edge';
		if (/chrome/i.test(userAgent)) return 'Chrome';
		if (/safari/i.test(userAgent)) return 'Safari';
		if (/firefox/i.test(userAgent)) return 'Firefox';
		return '';
	}
</script>

<svelte:head>
	<title>Sessions | Account | Better Svelte</title>
</svelte:head>

<Card.Root>
	<Card.Header>
		<div class="flex items-center justify-between">
			<div>
				<Card.Title>Active sessions</Card.Title>
				<Card.Description>
					{data.sessions.length} active session{data.sessions.length === 1 ? '' : 's'} across your devices.
				</Card.Description>
			</div>
			{#if data.sessions.length > 1}
				<form method="POST" action="?/revokeOthers" use:enhance>
					<Button type="submit" variant="outline" size="sm">Revoke all others</Button>
				</form>
			{/if}
		</div>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		{#if form?.error}
			<Field.Error>{form.error}</Field.Error>
		{/if}

		<Item.Group>
			{#each data.sessions as session (session.id)}
				{@const isCurrent = session.token === data.currentSessionToken}
				{@const Icon = deviceIcon(session.userAgent)}
				{@const device = deviceLabel(session.userAgent)}
				{@const browser = browserLabel(session.userAgent)}
				<Item.Root variant="outline">
					<Item.Media variant="icon">
						<Icon class="size-4 text-muted-foreground" />
					</Item.Media>
					<Item.Content>
						<Item.Title>{device}{browser ? ` · ${browser}` : ''}</Item.Title>
						<Item.Description>
							{#if session.ipAddress}
								{session.ipAddress} ·
							{/if}
							Expires {new Date(session.expiresAt).toLocaleDateString('en-US', {
								month: 'short',
								day: 'numeric',
								year: 'numeric'
							})}
						</Item.Description>
					</Item.Content>
					<Item.Actions>
						{#if isCurrent}
							<span
								class="rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-400"
							>
								Current
							</span>
						{:else}
							<form method="POST" action="?/revoke" use:enhance>
								<input type="hidden" name="sessionToken" value={session.token} />
								<Button
									type="submit"
									variant="ghost"
									size="sm"
									class="text-destructive hover:bg-destructive/10 hover:text-destructive"
								>
									Revoke
								</Button>
							</form>
						{/if}
					</Item.Actions>
				</Item.Root>
			{/each}
		</Item.Group>
	</Card.Content>
</Card.Root>
