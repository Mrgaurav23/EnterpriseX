# EnterpriseX — Frontend + Backend CRUD Demo

A simplified educational ERP application based on the core modules in the EnterpriseX assignment PDF.

## Architecture
- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS
- Backend: Next.js API Route Handlers (server-side REST endpoints)
- Integration: frontend uses `fetch('/api/...')` for all CRUD operations
- Data: server-side in-memory store (sample data)

## API endpoints
For each module (`vendors`, `customers`, `products`, `purchase-orders`, `goods-receipt`, `inventory`, `sales-orders`, `invoices`, `payments`, `accounts`, `approvals`, `reports`, `audit-trail`):
- `GET /api/{module}` — list records
- `POST /api/{module}` — create record
- `PUT /api/{module}/{id}` — update record
- `DELETE /api/{module}/{id}` — delete record
- `POST /api/reset` — reset demo data

## Run locally
1. Install Node.js 18.17 or later.
2. Open this folder in VS Code.
3. Open the terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

## Important limitations
This is a simple integrated frontend/backend CRUD demo. The API is real and runs server-side, but records are stored in memory, not in a persistent database. Data resets when the server restarts. It does not include PostgreSQL, authentication/RBAC, production accounting logic, payment gateway, external integrations, automated tests, deployment, or the complete advanced 15-assessment scope in the assignment PDF. Do not describe it as a production ERP or full completion of the assignment.
# EnterpriseX
