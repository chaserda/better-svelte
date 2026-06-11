# Better Svelte

A production-ready SvelteKit starter with [Better Auth](https://better-auth.com/) wired up end-to-end — authentication, multi-tenant organizations, and a full shadcn-svelte UI — so you can skip the boilerplate and start building.

**Author:** Chase Hemerda

---

## What's included

- **Authentication** — email/password with optional email verification, Google OAuth, passkeys
- **Multi-organization** — role-based access (owner, admin, member), invitations, org switcher
- **Account management** — profile, security, active sessions, sign-in methods, appearance
- **Team & settings** — org management, member invitations, role controls
- **Light/dark theme** — system-aware toggle via mode-watcher
- **40+ UI components** — full shadcn-svelte component library (bits-ui)

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [SvelteKit](https://kit.svelte.dev/) 2 + Svelte 5 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI | [shadcn-svelte](https://www.shadcn-svelte.com/) + [bits-ui](https://bits-ui.com/) |
| Auth | [Better Auth](https://better-auth.com/) |
| Database | PostgreSQL via [Drizzle ORM](https://orm.drizzle.team/) |
| Email | [Resend](https://resend.com/) (optional) |
| Dev DB | Docker Compose |

## Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Docker](https://www.docker.com/) (for local PostgreSQL)

## Getting started

```sh
# 1. Install dependencies
npm install

# 2. Copy and fill in env vars
cp .env.example .env

# 3. Start the local database
npm run db:start

# 4. Push the schema
npm run db:push

# 5. Run the dev server
npm run dev
```

## Environment variables

### Required

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string (e.g. `postgres://root:password@localhost:5432/local`) |
| `ORIGIN` | Base URL of your app (e.g. `http://localhost:5173`) |
| `BETTER_AUTH_SECRET` | 32+ character secret for signing sessions — `openssl rand -base64 32` |

### Email — Resend (optional)

Email verification and team invitation emails are disabled if these are not set.

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com/) |
| `EMAIL_FROM` | Sender address — must be from a domain verified in Resend |

### Google OAuth (optional)

Enables "Continue with Google" on login and signup. Create credentials at [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials. Set the redirect URI to `${ORIGIN}/api/auth/callback/google`.

| Variable | Description |
|---|---|
| `GOOGLE_CLIENT_ID` | OAuth 2.0 client ID |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 client secret |

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run check` | Type-check with svelte-check |
| `npm run lint` | Check formatting (Biome + Prettier) |
| `npm run format` | Auto-format |
| `npm run db:start` | Start the local PostgreSQL Docker container |
| `npm run db:stop` | Stop the Docker container |
| `npm run db:push` | Push schema changes directly (dev only) |
| `npm run db:generate` | Generate a migration file |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run auth:schema` | Regenerate the Better Auth schema after changing auth config |

## Project structure

```
src/
├── lib/
│   ├── components/       # Shared UI components (shadcn-svelte + layout)
│   ├── server/
│   │   ├── auth.ts       # Better Auth configuration
│   │   ├── email.ts      # Resend email templates
│   │   └── db/           # Drizzle schema and database client
│   └── authClient.ts     # Client-side Better Auth instance
└── routes/
    ├── (app)/            # Protected app routes (dashboard, settings)
    ├── (marketing)/      # Public landing page
    ├── account/          # User account management
    ├── auth/             # Login, signup, email verification
    └── onboarding/       # Create organization flow
```

## Optional: remove organizations

If you don't need multi-tenant organizations, follow these steps to strip them out.

**1. `src/lib/server/auth.ts`**

- Remove `organization` from the `better-auth/plugins` import
- Remove the `getInitialOrganization` function
- Remove `organization({...})` from the `plugins` array
- Remove `sendInvitationEmail` from the email import
- Remove the entire `databaseHooks` block (it only sets `activeOrganizationId`)
- Remove the `member` import and the `eq` import (both were only used by `getInitialOrganization`)

**2. `src/lib/authClient.ts`**

- Remove `organizationClient` from the `better-auth/client/plugins` import
- Remove `organizationClient()` from the `plugins` array

**3. `src/routes/(app)/+layout.server.ts`**

Replace the load function body with just:

```ts
if (!locals.user || !locals.session) return redirect(302, '/auth/login');
return { user: locals.user };
```

**4. `src/routes/(app)/+layout.svelte`**

Remove `memberRole={data.memberRole}` from `<MainNav>`.

**5. `src/routes/(app)/components/main-nav.svelte`**

Remove the `memberRole` prop and `canAccessSettings` derived. Show Settings unconditionally:

```ts
const navMain = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboardIcon },
  { title: 'Settings', url: '/settings/security', icon: Settings2Icon }
];
```

**6. `src/routes/(app)/settings/+layout.svelte`**

Remove the Organization, Team, and Invitations tabs. Delete the `memberRole` prop — Security is no longer owner-only.

**7. Delete these directories**

```
src/routes/(app)/settings/organization/
src/routes/(app)/settings/team/
src/routes/(app)/settings/invitations/
src/routes/onboarding/
src/routes/account/organizations/
```

**8. `src/lib/server/email.ts`**

Remove the `sendInvitationEmail` function.

**9. `src/routes/(app)/components/nav-breadcrumb.svelte`**

Remove the `settings/organization`, `settings/team`, and `settings/invitations` breadcrumb entries.

**10. Regenerate the auth schema (optional)**

After removing the plugin, run `npm run auth:schema` to drop the org/member/invitation table definitions from the generated schema file. Then run `npm run db:push` to apply the changes.

---

## Deploying

Install a [SvelteKit adapter](https://svelte.dev/docs/kit/adapters) for your target platform, then:

```sh
npm run build
npm run preview
```
