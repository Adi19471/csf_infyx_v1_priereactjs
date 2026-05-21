/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { ProtectedRoute } from './ProtectedRoute'

const Login = lazy(() => import('../pages/auth/Login'))
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'))
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const Users = lazy(() => import('../pages/admin/Users'))
const Roles = lazy(() => import('../pages/admin/Roles'))
const Permissions = lazy(() => import('../pages/admin/Permissions'))
const AdminConsole = lazy(() => import('../pages/admin/AdminConsole'))
const Reports = lazy(() => import('../pages/modules/Reports'))
const Files = lazy(() => import('../pages/modules/FileManagement'))
const GenericModule = lazy(() => import('../pages/modules/GenericModule'))
const GateIn = lazy(() => import('../modules/gate-in/pages/GateInPage'))
const GateOut = lazy(() => import('../modules/gate-out/pages/GateOutPage'))
const Containers = lazy(() => import('../modules/containers/pages/ContainerManagementPage'))
const Yard = lazy(() => import('../modules/yard/pages/YardManagementPage'))
const Vehicles = lazy(() => import('../modules/vehicle/pages/VehicleManagementPage'))
const Settings = lazy(() => import('../pages/settings/Settings'))
const Profile = lazy(() => import('../pages/Profile'))
const Notifications = lazy(() => import('../pages/Notifications'))
const HelpCenter = lazy(() => import('../pages/HelpCenter'))
const ErrorPage = lazy(() => import('../pages/ErrorPage'))

const subModuleRoutes = [
  ['/gate-in/token-entry', 'Gate In Token Entry'],
  ['/gate-in/vehicle-check', 'Gate In Vehicle Check'],
  ['/gate-in/weigh-bridge', 'Gate In Weigh Bridge'],
  ['/gate-out/release-approval', 'Gate Out Release Approval'],
  ['/gate-out/security-pass', 'Gate Out Security Pass'],
  ['/gate-out/exit-register', 'Gate Out Exit Register'],
  ['/containers/register', 'Container Register'],
  ['/containers/holds', 'Container Hold Management'],
  ['/containers/documents', 'Container Document Status'],
  ['/yard/slot-planner', 'Yard Slot Planner'],
  ['/yard/dwell-monitor', 'Yard Dwell Monitor'],
  ['/yard/equipment-moves', 'Yard Equipment Moves'],
  ['/vehicles/trip-planner', 'Vehicle Trip Planner'],
  ['/vehicles/driver-desk', 'Driver Desk'],
  ['/vehicles/parking-lanes', 'Parking Lanes'],
  ['/admin-console/screen-registry', 'Admin Screen Registry'],
  ['/admin-console/security-policy', 'Security Policy Setup'],
  ['/admin-console/integrations', 'Admin Integrations'],
  ['/users/directory', 'User Directory'],
  ['/users/invite', 'Invite Users'],
  ['/users/locked', 'Locked Accounts'],
  ['/roles/builder', 'Role Builder'],
  ['/roles/menu-mapping', 'Role Menu Mapping'],
  ['/permissions/screen-matrix', 'Permission Screen Matrix'],
  ['/permissions/button-rules', 'Permission Button Rules'],
  ['/reports/gate', 'Gate Reports'],
  ['/reports/yard', 'Yard Reports'],
  ['/reports/audit', 'Audit Reports'],
  ['/files/upload-center', 'File Upload Center'],
  ['/files/document-library', 'Document Library'],
  ['/audit-logs/login-events', 'Audit Login Events'],
  ['/audit-logs/export-history', 'Audit Export History'],
  ['/activity-monitoring/live', 'Live Activity Monitor'],
  ['/activity-monitoring/tasks', 'Activity Task Queue'],
  ['/inventory/stock-ledger', 'Inventory Stock Ledger'],
  ['/inventory/reorder-alerts', 'Inventory Reorder Alerts'],
  ['/system-config/app-settings', 'System App Settings'],
  ['/system-config/workflow-rules', 'Workflow Rules'],
]

export const AppRouter = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/reset-password', element: <ResetPassword /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/users', element: <Users /> },
      { path: '/admin-console', element: <AdminConsole /> },
      { path: '/roles', element: <Roles /> },
      { path: '/permissions', element: <Permissions /> },
      { path: '/reports', element: <Reports /> },
      { path: '/gate-in', element: <GateIn /> },
      { path: '/gate-out', element: <GateOut /> },
      { path: '/containers', element: <Containers /> },
      { path: '/yard', element: <Yard /> },
      { path: '/vehicles', element: <Vehicles /> },
      { path: '/settings', element: <Settings /> },
      { path: '/profile', element: <Profile /> },
      { path: '/notifications', element: <Notifications /> },
      { path: '/help', element: <HelpCenter /> },
      { path: '/files', element: <Files /> },
      { path: '/audit-logs', element: <GenericModule module="Audit Logs" /> },
      { path: '/activity-monitoring', element: <GenericModule module="Activity Monitoring" /> },
      { path: '/employees', element: <GenericModule module="Employee Management" /> },
      { path: '/customers', element: <GenericModule module="Customer Management" /> },
      { path: '/inventory', element: <GenericModule module="Inventory Module" /> },
      { path: '/finance', element: <GenericModule module="Finance Module" /> },
      { path: '/system-config', element: <GenericModule module="System Configurations" /> },
      { path: '/access-logs', element: <GenericModule module="Access Logs" /> },
      ...subModuleRoutes.map(([path, module]) => ({ path, element: <GenericModule module={module} /> })),
    ],
  },
  { path: '/403', element: <ErrorPage code="403" /> },
  { path: '*', element: <ErrorPage code="404" /> },
])
