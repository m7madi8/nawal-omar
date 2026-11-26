import { guardResponse, requireAdminAccess } from '@/lib/admin-auth';
import { PERMISSION } from '@/lib/admin/permissions';
import { validateNewYearFeaturesContentPair } from '@/lib/localRetreats/validateNewYearFeaturesContent.js';
import {
  readNewYearFeaturesContentPair,
  writeNewYearFeaturesContentPair,
} from '@/lib/localRetreats/newYearFeaturesContentPaths.js';
import { isNewYearFeaturesContentReady } from '@/lib/localRetreats/loadNewYearFeaturesContent.js';

export async function GET(request) {
  const guard = await requireAdminAccess(request, { permission: PERMISSION.CONTENT_READ });
  const denied = guardResponse(guard);
  if (denied) return denied;

  const content = readNewYearFeaturesContentPair();
  return Response.json({
    ok: true,
    content,
    ready: isNewYearFeaturesContentReady(content),
    publicPath: '/local-retreats/new-year-features',
  });
}

export async function PUT(request) {
  const guard = await requireAdminAccess(request, {
    permission: PERMISSION.CONTENT_WRITE,
    mutation: true,
  });
  const denied = guardResponse(guard);
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const payload = { ar: body?.ar, en: body?.en };
  const validation = validateNewYearFeaturesContentPair(payload);
  if (!validation.ok) {
    return Response.json({ error: validation.error, code: 'VALIDATION_FAILED' }, { status: 400 });
  }

  writeNewYearFeaturesContentPair(payload);
  return Response.json({
    ok: true,
    ready: isNewYearFeaturesContentReady(payload),
  });
}
