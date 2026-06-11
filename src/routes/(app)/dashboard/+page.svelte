<script lang="ts">
	const required = [
		{
			name: 'DATABASE_URL',
			example: 'postgres://root:password@localhost:5432/local',
			description:
				'PostgreSQL connection string. Run `npm run db:start` to start a local Docker container, then `npm run db:push` to apply the schema.'
		},
		{
			name: 'ORIGIN',
			example: 'http://localhost:5173',
			description:
				'Base URL of your app. Used by Better Auth for redirects and callbacks. Set to your production domain when deploying.'
		},
		{
			name: 'BETTER_AUTH_SECRET',
			example: 'a-random-32-character-string',
			description: 'Secret key used to sign sessions. Generate one with: openssl rand -base64 32'
		}
	];

	const email = [
		{
			name: 'RESEND_API_KEY',
			example: 're_123abc...',
			description: 'Your Resend API key. Email verification turns on automatically once this is set.'
		},
		{
			name: 'EMAIL_FROM',
			example: 'Your App <noreply@yourdomain.com>',
			description:
				'Sender address on outgoing emails. Must be from a domain verified in your Resend account.'
		}
	];

	const google = [
		{
			name: 'GOOGLE_CLIENT_ID',
			example: '123456789.apps.googleusercontent.com',
			description: 'OAuth 2.0 client ID from Google Cloud Console.'
		},
		{
			name: 'GOOGLE_CLIENT_SECRET',
			example: 'GOCSPX-...',
			description: 'OAuth 2.0 client secret.'
		}
	];

	const commands = [
		{ cmd: 'npm run db:start', description: 'Start the local PostgreSQL Docker container.' },
		{ cmd: 'npm run db:push', description: 'Push the Drizzle schema to the database (dev only).' },
		{ cmd: 'npm run db:studio', description: 'Open Drizzle Studio to browse your database.' },
		{
			cmd: 'npm run auth:schema',
			description: 'Regenerate the Better Auth schema after changing auth config.'
		}
	];
</script>

<svelte:head>
	<title>Dashboard | Better Svelte</title>
</svelte:head>

{#snippet envVar(name: string, example: string, description: string)}
	<div class="rounded-lg border border-border p-4">
		<div class="flex flex-wrap items-baseline gap-3">
			<code class="font-mono text-sm font-semibold">{name}</code>
			<code class="font-mono text-xs text-muted-foreground">{example}</code>
		</div>
		<p class="mt-1.5 text-sm text-muted-foreground">{description}</p>
	</div>
{/snippet}

<div class="mx-auto max-w-2xl space-y-8 py-8">
	<div>
		<h1 class="text-xl font-semibold">Setup</h1>
		<p class="mt-1 text-sm text-muted-foreground">
			Configure your <code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">.env</code> file
			to enable all features. Copy
			<code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">.env.example</code> to get started.
		</p>
	</div>

	<section class="space-y-4">
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Required</h2>
		<div class="space-y-3">
			{#each required as v}
				{@render envVar(v.name, v.example, v.description)}
			{/each}
		</div>
	</section>

	<section class="space-y-4">
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			Email — Resend
		</h2>
		<p class="text-sm text-muted-foreground">
			Required for email verification and team invitations. Without this, email verification is
			disabled automatically. Get a free API key at <code class="font-mono text-xs">resend.com</code>.
		</p>
		<div class="space-y-3">
			{#each email as v}
				{@render envVar(v.name, v.example, v.description)}
			{/each}
		</div>
	</section>

	<section class="space-y-4">
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			Google OAuth
		</h2>
		<p class="text-sm text-muted-foreground">
			Enables "Continue with Google" on login and signup. Create credentials at
			<code class="font-mono text-xs">console.cloud.google.com</code> → APIs & Services →
			Credentials. Set the redirect URI to
			<code class="font-mono text-xs"
				>{'${ORIGIN}'}/api/auth/callback/google</code
			>.
		</p>
		<div class="space-y-3">
			{#each google as v}
				{@render envVar(v.name, v.example, v.description)}
			{/each}
		</div>
	</section>

	<section class="space-y-4">
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			Useful commands
		</h2>
		<div class="space-y-3">
			{#each commands as c}
				<div class="flex items-baseline gap-4">
					<code class="w-52 shrink-0 font-mono text-xs font-medium">{c.cmd}</code>
					<p class="text-sm text-muted-foreground">{c.description}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="space-y-4">
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			Optional: remove organizations
		</h2>
		<p class="text-sm text-muted-foreground">
			If your app doesn't need multi-tenant organizations, follow these steps to strip them out.
		</p>
		<div class="space-y-3 text-sm">
			{#each [
				{ file: 'src/lib/server/auth.ts', action: 'Remove the organization() plugin, getInitialOrganization function, sendInvitationEmail import, and the entire databaseHooks block. Remove the member and eq imports too.' },
				{ file: 'src/lib/authClient.ts', action: 'Remove organizationClient from the import and from the plugins array.' },
				{ file: 'src/routes/(app)/+layout.server.ts', action: 'Replace the load body with: if (!locals.user || !locals.session) return redirect(302, \'/auth/login\'); return { user: locals.user };' },
				{ file: 'src/routes/(app)/+layout.svelte', action: 'Remove memberRole={data.memberRole} from <MainNav>.' },
				{ file: 'src/routes/(app)/components/main-nav.svelte', action: 'Remove the memberRole prop and canAccessSettings derived. Show Settings unconditionally.' },
				{ file: 'src/routes/(app)/settings/+layout.svelte', action: 'Remove the Organization, Team, and Invitations tabs. Remove the memberRole prop.' },
				{ file: 'src/lib/server/email.ts', action: 'Remove the sendInvitationEmail function.' },
				{ file: 'src/routes/(app)/components/nav-breadcrumb.svelte', action: 'Remove the settings/organization, settings/team, and settings/invitations breadcrumb entries.' },
			] as step}
				<div class="rounded-lg border border-border p-4">
					<code class="font-mono text-xs font-semibold">{step.file}</code>
					<p class="mt-1.5 text-muted-foreground">{step.action}</p>
				</div>
			{/each}
			<div class="rounded-lg border border-border p-4">
				<code class="font-mono text-xs font-semibold">Delete these directories</code>
				<div class="mt-2 space-y-1">
					{#each [
						'src/routes/(app)/settings/organization/',
						'src/routes/(app)/settings/team/',
						'src/routes/(app)/settings/invitations/',
						'src/routes/onboarding/',
						'src/routes/account/organizations/',
					] as dir}
						<p><code class="font-mono text-xs text-muted-foreground">{dir}</code></p>
					{/each}
				</div>
			</div>
			<div class="rounded-lg border border-border p-4">
				<code class="font-mono text-xs font-semibold">Regenerate the auth schema (optional)</code>
				<p class="mt-1.5 text-muted-foreground">
					Run <code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">npm run auth:schema</code>
					then
					<code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">npm run db:push</code> to drop
					the org/member/invitation tables from the database.
				</p>
			</div>
		</div>
	</section>

	<p class="text-xs text-muted-foreground">
		Delete or replace this page once you're ready to build. Add your own routes inside
		<code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">src/routes/(app)/</code> — auth
		and org guards are already wired up.
	</p>
</div>
