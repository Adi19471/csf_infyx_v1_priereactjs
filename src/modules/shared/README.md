Shared runtime contracts for Octopus CFS.

- Keep cross-module primitives here only when they are stable.
- Module-specific APIs, hooks, stores, routes, and utilities stay inside each `src/modules/*` folder.
- This structure is ready for micro frontend extraction because every domain module has its own boundary.
