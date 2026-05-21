# Octopus CFS

Enterprise high-performance SaaS ERP for logistics, port, gate, yard, terminal, container, vehicle, and warehouse operations.

## Stack

- React 19, Vite 8, React Router 7 with lazy-loaded module routes
- PrimeReact, PrimeIcons, PrimeFlex, Tailwind CSS 4
- Zustand, TanStack Query, Axios interceptors, token refresh queue, request cancellation
- React Hook Form, Yup, Framer Motion
- Chart.js/PrimeReact Chart, ApexCharts, Recharts
- i18n for English, Hindi, and Telugu
- Docker, Nginx, Apache rewrite rules, GitHub Actions CI

## Setup

```bash
npm install
npm run dev
```

Demo login:

```text
admin@octopuscfs.local
admin123
```

## Commands

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run mock-api
```

## Folder Structure

```text
src/
  assets/       static images and icons
  components/   reusable UI, tables, forms, charts, files, notifications
  context/      reserved for app contexts
  data/         mock JSON and demo data
  hooks/        reusable hooks
  i18n/         multilingual resources
  layouts/      auth and application shells
  pages/        route-level screens
  routes/       router and guards
  services/     Axios client and mock API layer
  store/        Zustand persisted app store
  styles/       app CSS and theme variables
  themes/       runtime theme bridge
  utils/        permissions and export helpers
  modules/
    auth/
    dashboard/
    gate-in/
    gate-out/
    containers/
    yard/
    vehicle/
    reports/
    admin/
    notifications/
```

Each module contains `pages/`, `services/`, `hooks/`, `components/`, `routes/`, `store/`, and `utils/` so domain code can scale independently or move into a future micro frontend.

## Octopus CFS Modules

- Authentication: SSO-ready login, JWT, session management, role access.
- Dashboard: live KPI, gate status, vehicle analytics, pending operations, activity logs.
- Gate In: vehicle entry, token generation, OCR/RFID readiness, driver/container entry, yard allocation, weigh bridge hooks.
- Gate Out: invoice validation, security verification, exit approval, out pass generation, e-seal checks.
- Container Management: tracking, history, movement status, yard position.
- Yard Management: planning, bay/slot allocation, visualization, capacity tracking.
- Vehicle Management: vehicle master, driver master, tracking, blacklist readiness.
- Reports: gate, vehicle, yard, audit, and activity reports with Excel/PDF exports.
- Admin: users, roles, permissions, settings, theme configuration, audit logs.
- Notifications: alerts with SMS, email, WhatsApp, and WebSocket-ready structure.

## Theme Configuration

The floating palette button opens a runtime theme panel. Settings are persisted in `localStorage` via Zustand and applied as CSS variables:

- Font family and size
- Border radius
- Corporate, Fluent, Material, and Bootstrap-style color presets
- Dark/light mode
- Compact mode, RTL, animations, high contrast
- Vertical, horizontal, hybrid, and dock layout flags

## Architecture Notes

- `ProtectedRoute` handles JWT presence, session expiry, and route permission checks.
- `apiClient` includes Authorization, CSRF-ready headers, token refresh, retry logic, request de-duping, and cancellation support.
- `EnterpriseDataTable` includes debounced filtering, pagination, multi-sort, virtual rows, grouping, column resize/reorder, frozen columns, row expansion, inline editing, selection, export, and local table state.
- The dashboard uses a saved widget order structure and is ready for full drag-and-drop dashboard personalization.
- Notifications are badge, toast, read-state, and WebSocket-ready.

## Performance Standards

- SPA routing only, no full page reloads.
- Route-level lazy loading and Vite manual vendor chunks.
- React Query caching with cancellation-friendly hooks.
- Debounced search, virtualized tables, memoized yard and module pages.
- Skeleton loaders for async states.
- Zustand module stores for lightweight local state.

## Deployment

Build static assets:

```bash
npm run build
```

Run with Docker:

```bash
docker build -t erp-flow .
docker run -p 8080:80 erp-flow
```

Nginx config is in `nginx/default.conf`. Apache SPA rewrites are in `apache-rewrite.conf`. CI is in `.github/workflows/ci.yml`.
