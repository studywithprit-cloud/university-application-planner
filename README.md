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
