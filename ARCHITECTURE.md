# MyLab architecture decisions

## Product principles
1. One identity layer, multiple workspaces.
2. Every shared record is scoped to a workspace.
3. Modules are independently deployable UI/features over shared services.
4. AI is an optional service layer, not a privileged database bypass.
5. No secret keys in the browser.

## Frontend layout
- `src/App.tsx`: application shell, auth gate, navigation and Phase 1 dashboard.
- `src/components/`: reusable UI components (expanded in Phase 2).
- `src/lib/`: integrations and shared services.
- `src/types.ts`: shared domain types.
- `src/styles.css`: design system and responsive styling.

## Planned domain modules
- Identity & Workspaces: profiles, workspaces, memberships, invitations.
- Command: projects, tasks, milestones, activity.
- Knowledge: notes, documents, tags, links.
- Finance: accounts, transactions, categories, budgets.
- Laboratory: technical projects, calculations, experiments, attachments.
- Intelligence: dashboards, reports, AI-assisted analysis.
- Control: integrations, automations, device connections.
- Universe: graph projection of entities and relationships.

## Database rules
- Use UUID primary keys.
- Add `workspace_id` to workspace-owned records.
- Enforce access through RLS, never by hiding UI controls alone.
- Use server-side Edge Functions for invitations, privileged actions and AI provider calls.
- Store file metadata in Postgres and binary objects in private Storage buckets.

## Release sequence
1. Foundation: auth, profile, workspace, PWA shell, responsive dashboard.
2. Command: persistent projects/tasks and workspace switcher.
3. Knowledge: notes, tags, search and attachments.
4. Intelligence: server-side AI gateway and permission-aware retrieval.
5. Finance and Laboratory.
6. Control integrations and automation.
7. Universe visualization.
