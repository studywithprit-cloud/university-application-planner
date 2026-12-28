# University Application Planner

Organize university applications, fees and progress from a personal dashboard.

**TypeScript · React · Supabase**

## How it works

The authentication context selects the sign-in screen or dashboard. The checklist and cost components help track tasks and compare expenses.

## Run locally

Use Node.js 22 with npm. Create `.env.local` with `VITE_SUPABASE_URL` and the browser-safe `VITE_SUPABASE_ANON_KEY` for a test project. Never put a service role key in a Vite variable.

```powershell
npm ci
npm run dev
```

## What to check

After configuring the database, sign in with a test account, add a checklist item and inspect the cost breakdown. Use a second account to check data separation.

## Verification

Run from the project root.

```powershell
npm run build
```

## Scope and limitations

The database schema and access policies need to be provisioned separately. Review all default entries and personal details before sharing.

## Offline cost preview

Run npm ci and npm run dev without Supabase variables to use the calculator without signing in. Enter annual tuition, living expenses and scholarship in USD and an illustrative exchange rate. For 10000 tuition, 2000 living costs, 3000 scholarship and 80 INR per USD the annual result is 9000 USD or 720000 INR. Four-year estimates assume unchanged costs and rates.

The preview keeps inputs in memory. For connected use, verify account isolation and database access policies before entering personal details.

## Clear tuition and currency inputs together

Clear estimate empties the tuition, living costs, aid and conversion rate fields without changing your saved offers.

## Account isolation

For a dedicated test database, review and apply [owner-access.sql](owner-access.sql) after provisioning the seven tables with UUID user_id columns. It restricts all ordinary clients to their own rows even alongside broader policies. It does not create tables or grant privileges. Back up existing policies first. Never use privileged credentials in this app.
