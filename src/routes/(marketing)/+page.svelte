<svelte:head>
	<title>Better Svelte — SvelteKit Auth Starter</title>
</svelte:head>

<main class="mx-auto max-w-2xl px-6 py-24">
	<h1 class="text-3xl font-bold tracking-tight text-foreground">Better Svelte</h1>
	<p class="mt-3 text-lg text-muted-foreground">
		A SvelteKit starter with authentication, organizations, and account management already built in.
		Clone it and start building your product instead of your auth system.
	</p>

	<div class="mt-10 flex gap-3">
		<a
			href="/auth/signup"
			class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
		>
			Get started
		</a>
		<a
			href="/auth/login"
			class="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
		>
			Log in
		</a>
	</div>

	<hr class="my-12 border-border" />

	<section>
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			What's included
		</h2>
		<ul class="mt-4 flex flex-col gap-3">
			{#each included as item}
				<li class="flex flex-col">
					<span class="text-sm font-medium text-foreground">{item.title}</span>
					<span class="text-sm text-muted-foreground">{item.description}</span>
				</li>
			{/each}
		</ul>
	</section>

	<hr class="my-12 border-border" />

	<section>
		<h2 class="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
			What to do next
		</h2>
		<ul class="mt-4 flex flex-col gap-3">
			{#each next as item}
				<li class="flex flex-col">
					<span class="text-sm font-medium text-foreground">{item.title}</span>
					<span class="text-sm text-muted-foreground">{item.description}</span>
				</li>
			{/each}
		</ul>
	</section>
</main>

<script lang="ts">
	const included = [
		{
			title: 'Authentication',
			description:
				'Email/password with verification, Google OAuth, and passkey sign-in via Better Auth.'
		},
		{
			title: 'Organizations & teams',
			description: 'Multi-tenant orgs with owner/admin/member roles, invitations, and org switching.'
		},
		{
			title: 'Account management',
			description:
				'Profile, sessions, sign-in methods, appearance (light/dark), and security settings.'
		},
		{
			title: 'Onboarding flow',
			description: 'New users are guided to create an organization before accessing the app.'
		},
		{
			title: 'Email',
			description: 'Transactional email via Resend — verification, OTP, and team invitations.'
		},
		{
			title: 'Database',
			description: 'PostgreSQL with Drizzle ORM. Schema auto-generated from Better Auth config.'
		},
		{
			title: 'UI components',
			description: 'Tailwind CSS v4, shadcn-svelte, and a full component library ready to use.'
		}
	];

	const next = [
		{
			title: 'Add your routes',
			description: 'Drop your app pages inside src/routes/(app)/ — auth and org guards are already wired up.'
		},
		{
			title: 'Customize the theme',
			description: 'Edit the CSS variables in layout.css to match your brand.'
		},
		{
			title: 'Set up email',
			description: 'Add a Resend API key to enable email verification and invitation emails.'
		},
		{
			title: 'Add billing',
			description: 'Wire in Stripe or another provider when you\'re ready to charge.'
		},
		{
			title: 'Deploy',
			description: 'Install a SvelteKit adapter for your target platform and ship.'
		}
	];
</script>
