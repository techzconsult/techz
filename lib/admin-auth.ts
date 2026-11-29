import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

interface StoredAdminAuth {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

const globalForSecret = globalThis as unknown as { __techzAdminSecret?: Buffer };

function getSigningSecret(): Buffer {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return crypto.createHash('sha256').update(envSecret).digest();
  }
  if (!globalForSecret.__techzAdminSecret) {
    globalForSecret.__techzAdminSecret = crypto.randomBytes(32);
  }
  return globalForSecret.__techzAdminSecret;
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_USERNAME?.trim() && process.env.ADMIN_PASSWORD?.trim());
}

export async function getStoredAdmin(): Promise<StoredAdminAuth | null> {
  try {
    const raw = await fs.readFile(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminAuth;
    if (parsed?.username && parsed?.salt && parsed?.passwordHash) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function isAdminSetupRequired(): Promise<boolean> {
  if (isEnvAdminConfigured()) return false;
  const stored = await getStoredAdmin();
  return stored === null;
}

export async function claimInitialAdmin(
  username: string,
  password: string
): Promise<{ ok: true; username: string } | { ok: false; error: string }> {
  if (isEnvAdminConfigured()) {
    return { ok: false, error: 'Admin credentials are already configured via environment secrets.' };
  }

  const trimmedUser = username.trim();
  if (trimmedUser.length < 3 || trimmedUser.length > 64) {
    return { ok: false, error: 'Username must be between 3 and 64 characters.' };
  }
  if (password.length < 8 || password.length > 128) {
    return { ok: false, error: 'Password must be between 8 and 128 characters.' };
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');

  const record: StoredAdminAuth = {
    username: trimmedUser,
    salt,
    passwordHash: derived,
    createdAt: new Date().toISOString(),
  };

  try {
    // Atomic exclusive create prevents race conditions or overwriting an existing admin
    await fs.writeFile(AUTH_FILE, JSON.stringify(record, null, 2), { encoding: 'utf8', flag: 'wx' });
    return { ok: true, username: trimmedUser };
  } catch {
    return { ok: false, error: 'Admin account has already been claimed. Please sign in.' };
  }
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<{ ok: true; username: string } | { ok: false; error: string }> {
  const trimmedUser = username.trim();
  if (!trimmedUser || !password) {
    return { ok: false, error: 'Username and password are required.' };
  }

  // Configured environment secrets always take precedence over any claimed fallback hash
  if (isEnvAdminConfigured()) {
    const envUser = process.env.ADMIN_USERNAME!.trim();
    const envPass = process.env.ADMIN_PASSWORD!;
    const userMatch = constantTimeStringEqual(trimmedUser, envUser);
    const passMatch = constantTimeStringEqual(password, envPass);
    if (userMatch && passMatch) {
      return { ok: true, username: envUser };
    }
    return { ok: false, error: 'Invalid username or password.' };
  }

  const stored = await getStoredAdmin();
  if (!stored) {
    return { ok: false, error: 'Admin account not yet initialized. Complete first-run setup.' };
  }

  const userMatch = constantTimeStringEqual(trimmedUser, stored.username);
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const expected = Buffer.from(stored.passwordHash, 'hex');
  const passMatch =
    derived.length === expected.length && crypto.timingSafeEqual(derived, expected);

  if (userMatch && passMatch) {
    return { ok: true, username: stored.username };
  }
  return { ok: false, error: 'Invalid username or password.' };
}

interface TokenPayload {
  sub: string;
  role: 'admin';
  exp: number;
}

export function createAdminSessionToken(username: string): string {
  const payload: TokenPayload = {
    sub: username,
    role: 'admin',
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminAuthorizationHeader(
  authHeader: string | null
): { valid: true; username: string } | { valid: false } {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { valid: false };
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  if (!constantTimeStringEqual(sig, expectedSig)) {
    return { valid: false };
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (
      payload.role === 'admin' &&
      typeof payload.sub === 'string' &&
      typeof payload.exp === 'number' &&
      payload.exp > Date.now()
    ) {
      return { valid: true, username: payload.sub };
    }
    return { valid: false };
  } catch {
    return { valid: false };
  }
}
