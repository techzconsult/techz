import { NextRequest, NextResponse } from 'next/server';
import {
  claimInitialAdmin,
  createAdminSessionToken,
  isAdminSetupRequired,
  isEnvAdminConfigured,
  verifyAdminAuthorizationHeader,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

export async function GET(req: NextRequest) {
  const setupRequired = await isAdminSetupRequired();
  const envConfigured = isEnvAdminConfigured();
  const session = verifyAdminAuthorizationHeader(req.headers.get('authorization'));

  return NextResponse.json({
    setupRequired,
    envConfigured,
    authenticated: session.valid,
    username: session.valid ? session.username : null,
  });
}

export async function POST(req: NextRequest) {
  let body: { action?: unknown; username?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const action = typeof body.action === 'string' ? body.action : 'login';
  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (action === 'setup') {
    const setupRequired = await isAdminSetupRequired();
    if (!setupRequired) {
      return NextResponse.json(
        { error: 'Admin setup is already completed. Please sign in.' },
        { status: 403 }
      );
    }

    const result = await claimInitialAdmin(username, password);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const token = createAdminSessionToken(result.username);
    return NextResponse.json({ token, username: result.username }, { status: 201 });
  }

  if (action === 'login') {
    const result = await verifyAdminCredentials(username, password);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    const token = createAdminSessionToken(result.username);
    return NextResponse.json({ token, username: result.username });
  }

  return NextResponse.json({ error: 'Unsupported action.' }, { status: 400 });
}
