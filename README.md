# MyLab — Personal Command Center

Independent multi-user PWA project. This repository is separate from VALHALLA.

## Phase 1 included
- Responsive React + TypeScript + Vite application shell
- Mobile-first navigation and dashboard UI
- Demo mode when Supabase credentials are not configured
- Supabase email/password sign-in and sign-up wiring
- PWA manifest and service-worker generation
- Initial SQL schema for profiles, workspaces, memberships, projects, tasks and notes
- Row Level Security policies for workspace-scoped data

## Stack
- React 19, TypeScript, Vite
- Supabase Auth + PostgreSQL + RLS
- vite-plugin-pwa
- lucide-react
- Cloudflare Pages (recommended deployment target)

## Local run
1. Install Node.js 20.19+ or 22.12+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill in a dedicated Supabase project's URL and anon key.
4. Apply `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor.
5. `npm run dev`

Without `.env.local`, the UI runs in demo mode. Demo-created projects are kept in memory only and are not synced.

## Multi-user model
- A user signs up and receives a profile plus a personal workspace via the database trigger.
- Workspaces can later include additional users with roles: owner, admin, member, viewer.
- All workspace content carries `workspace_id`; RLS checks membership on every read/write.
- Invitations should be implemented through a trusted server-side function using Supabase Admin API. Never put a service-role key in frontend variables.

## Security notes
- Use a NEW dedicated Supabase project for MyLab. Do not reuse VALHALLA's database or expose service-role keys.
- Enable email confirmation and configure allowed redirect URLs before production use.
- Review and test RLS policies with at least two test accounts before inviting real users.
- The current dashboard contains sample metrics and a local demo project list; those are explicitly demo values, not real analytics.

## Current limitations
- Phase 1 is the application shell and foundation, not the complete product.
- Workspace invitation UI, persistent project CRUD, AI, finance, integrations and 3D Universe are not implemented yet.
