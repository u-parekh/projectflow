// Shared by the React app (initial data) and the Socket.IO server (which projects to update),
// so both sides always agree on project IDs and status values.

export const PROJECT_STATUSES = ['planned', 'in_progress', 'completed', 'on_hold'];

export const SEED_PROJECTS = [
  {
    id: 'prj-website-redesign',
    name: 'Website Redesign',
    description: 'Rebuild the marketing site on the new brand guidelines with faster page loads and an accessible navigation.',
    status: 'in_progress',
    createdAt: '2026-08-04T09:30:00.000Z',
    updatedAt: '2026-11-24T14:10:00.000Z',
  },
  {
    id: 'prj-mobile-app',
    name: 'Mobile App Development',
    description: 'Ship the first iOS and Android release of the field-team app, covering offline task lists and photo uploads.',
    status: 'in_progress',
    createdAt: '2026-07-14T08:00:00.000Z',
    updatedAt: '2026-11-27T10:45:00.000Z',
  },
  {
    id: 'prj-customer-portal',
    name: 'Customer Portal',
    description: 'Self-service portal where clients can view invoices, download reports and raise support tickets.',
    status: 'planned',
    createdAt: '2026-10-21T11:15:00.000Z',
    updatedAt: '2026-11-18T16:20:00.000Z',
  },
  {
    id: 'prj-analytics-dashboard',
    name: 'Analytics Dashboard',
    description: 'Internal dashboard that tracks weekly active users, retention cohorts and feature adoption from the events pipeline.',
    status: 'completed',
    createdAt: '2026-06-02T13:00:00.000Z',
    updatedAt: '2026-10-30T09:05:00.000Z',
  },
  {
    id: 'prj-payment-integration',
    name: 'Payment Integration',
    description: 'Replace the legacy checkout with card and UPI payments, including refunds and webhook reconciliation.',
    status: 'on_hold',
    createdAt: '2026-09-09T10:40:00.000Z',
    updatedAt: '2026-11-12T12:30:00.000Z',
  },
  {
    id: 'prj-design-system',
    name: 'Internal Design System',
    description: 'Shared component library with tokens, documentation and usage guidelines for every product team.',
    status: 'in_progress',
    createdAt: '2026-08-25T07:50:00.000Z',
    updatedAt: '2026-11-26T15:00:00.000Z',
  },
  {
    id: 'prj-onboarding-flow',
    name: 'Onboarding Flow Revamp',
    description: 'Shorten sign-up to three steps and add an in-product checklist to help new workspaces reach their first project.',
    status: 'planned',
    createdAt: '2026-11-03T09:00:00.000Z',
    updatedAt: '2026-11-03T09:00:00.000Z',
  },
  {
    id: 'prj-api-docs',
    name: 'Public API Documentation',
    description: 'Interactive reference for the REST API with authentication guides, code samples and a changelog.',
    status: 'completed',
    createdAt: '2026-05-19T12:20:00.000Z',
    updatedAt: '2026-09-15T17:40:00.000Z',
  },
];
