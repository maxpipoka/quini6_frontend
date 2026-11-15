# Backend Health Endpoints Contract Update

## Context
Frontend health page (`/admin/health`) expects specific fields from backend health endpoints that are currently missing in production. Mock API already returns correct contract.

## Current Production vs Expected Contract

### `GET /api/health`
**Current production response:**
```json
{
  "status": "ok",
  "timestamp": "2026-11-15T20:51:28.058Z"
}
```

**Expected contract (what frontend schemas require):**
```json
{
  "status": "ok",
  "timestamp": "2026-11-15T20:51:28.058Z",
  "version": "1.0.0",
  "uptime": 12345
}
```

### `GET /api/health/db`
**Current production response:**
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2026-11-15T20:51:28.058Z"
}
```

**Expected contract:**
```json
{
  "status": "ok",
  "latency": 15.5,
  "timestamp": "2026-11-15T20:51:28.058Z"
}
```

## Frontend Schemas (source of truth)
Location: `src/lib/schemas.ts`

```typescript
export const HealthCheckSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  timestamp: z.string().datetime(),
  uptime: z.number(),
  version: z.string(),
});

export const HealthDbSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  latency: z.number(),
  timestamp: z.string().datetime(),
});
```

## Mock API Reference (correct implementation)
Location: `tests/mock-api/server.mjs` (lines 139-182)

```javascript
// GET /api/health
sendJson(res, 200, { 
  status: 'ok', 
  timestamp: new Date().toISOString(),
  uptime: 12345,
  version: '1.0.0-test',
  worker: WORKER_ID 
}, req);

// GET /api/health/db  
sendJson(res, 200, { 
  status: 'ok', 
  latency: 15.5, 
  timestamp: new Date().toISOString() 
}, req);
```

## Required Backend Changes

### 1. `GET /api/health` — Add `version` and `uptime`
- `version`: string — app version (from package.json or build env)
- `uptime`: number — process uptime in seconds (`process.uptime()`)

### 2. `GET /api/health/db` — Add `latency` (replace `database` field)
- `latency`: number — DB query latency in milliseconds
- Remove `database` field (not in frontend schema)

## Files Likely to Modify (NestJS backend)
- `src/health/health.controller.ts` — endpoint handlers
- `src/health/health.service.ts` — health check logic
- `src/health/dto/health.dto.ts` — response DTOs (if using DTOs)

## Verification
After changes, these curl commands should return expected fields:
```bash
curl https://quini6-backend.vercel.app/api/health
# Should include: version, uptime

curl https://quini6-backend.vercel.app/api/health/db
# Should include: latency (not database)
```

## Notes
- Frontend already hardened with `safeParse` — won't crash if fields missing, but will show "Sin datos" instead of values
- E2E tests pass against mock (which has correct contract)
- No breaking changes — only adding fields, not removing required ones