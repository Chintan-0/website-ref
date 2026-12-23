/* A small example endpoint: put new ones next to it, in src/app/api/<name>/route.ts.
   Addresses end in a slash on this site, so call it as /api/health/. */
export function GET() {
  return Response.json({ ok: true, time: new Date().toISOString() });
}
