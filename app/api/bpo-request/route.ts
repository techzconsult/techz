import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const BPO_FILE = path.join(DATA_DIR, 'bpo-inquiries.json');

const ALLOWED_WORK_TYPES = ['Onsite', 'Hybrid', 'Remote'] as const;
type WorkType = (typeof ALLOWED_WORK_TYPES)[number];

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const companyName = String(body.companyName ?? '').trim();
  const companyEmail = String(body.companyEmail ?? '').trim();
  const requirements = String(body.requirements ?? '').trim();
  const position = String(body.position ?? '').trim();
  const responsibilities = String(body.responsibilities ?? '').trim();
  const workTypeRaw = String(body.workType ?? '').trim();
  const compensation = String(body.compensation ?? '').trim();
  const hoursPerWeek = String(body.hoursPerWeek ?? '').trim();

  if (companyName.length < 2 || companyName.length > 150) {
    return NextResponse.json({ error: 'Please enter a valid company name.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail) || companyEmail.length > 150) {
    return NextResponse.json({ error: 'Please enter a valid company email address.' }, { status: 400 });
  }
  if (position.length < 2 || position.length > 150) {
    return NextResponse.json({ error: 'Please specify the position or role.' }, { status: 400 });
  }
  if (requirements.length < 5 || requirements.length > 2500) {
    return NextResponse.json({ error: 'Please describe your staffing requirements.' }, { status: 400 });
  }
  if (responsibilities.length < 5 || responsibilities.length > 2500) {
    return NextResponse.json({ error: 'Please outline key responsibilities.' }, { status: 400 });
  }
  if (!ALLOWED_WORK_TYPES.includes(workTypeRaw as WorkType)) {
    return NextResponse.json(
      { error: 'Work type must be Onsite, Hybrid, or Remote.' },
      { status: 400 }
    );
  }
  if (compensation.length < 2 || compensation.length > 150) {
    return NextResponse.json({ error: 'Please specify compensation expectations.' }, { status: 400 });
  }
  if (hoursPerWeek.length < 1 || hoursPerWeek.length > 60) {
    return NextResponse.json({ error: 'Please specify hours of work per week.' }, { status: 400 });
  }

  const record = {
    referenceId: `BPO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    companyName,
    companyEmail,
    position,
    requirements,
    responsibilities,
    workType: workTypeRaw as WorkType,
    compensation,
    hoursPerWeek,
    submittedAt: new Date().toISOString(),
  };

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(BPO_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await fs.writeFile(BPO_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
  } catch {
    // Acknowledge request cleanly even if filesystem storage is read-only
  }

  return NextResponse.json({ ok: true, referenceId: record.referenceId }, { status: 201 });
}
