import crypto from 'node:crypto';
import type { Request } from 'express';
import type { FarmerProfile, HistoryRecord } from '../src/types.ts';

const SECRET_KEY =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const farmersByMobile = new Map<string, FarmerProfile>();
const farmersById = new Map<string, FarmerProfile>();
const historyByFarmer = new Map<string, HistoryRecord[]>();

export function normalizeMobile(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function isValidMobile(digits: string): boolean {
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidFarmerName(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length >= 2 && trimmed.length <= 80;
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input;
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64').toString('utf8');
}

function sign(payloadB64: string): string {
  const digest = crypto.createHmac('sha256', SECRET_KEY).update(payloadB64).digest();
  return base64UrlEncode(digest);
}

export function issueSessionToken(farmer: FarmerProfile): string {
  const payload = {
    sub: farmer.id,
    mobile: farmer.mobile,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30,
  };
  const payloadB64 = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string): { sub: string; mobile: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  const expectedSig = sign(payloadB64);

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadB64)) as {
      sub?: string;
      mobile?: string;
      exp?: number;
    };
    if (!parsed.sub || !parsed.mobile || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return { sub: parsed.sub, mobile: parsed.mobile };
  } catch {
    return null;
  }
}

export function getAuthenticatedFarmer(req: Request): FarmerProfile | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const existing = farmersById.get(payload.sub);
  if (existing) return existing;

  // Recreate lightweight farmer identity from verified signed token if restarted gracefully
  return {
    id: payload.sub,
    name: 'Farmer',
    mobile: payload.mobile,
    createdAt: new Date().toISOString(),
  };
}

export function upsertFarmer(name: string, mobileDigits: string, district?: string): FarmerProfile {
  const cleanName = name.trim();
  const cleanDistrict = district?.trim() ? district.trim().slice(0, 60) : undefined;
  const existing = farmersByMobile.get(mobileDigits);

  if (existing) {
    existing.name = cleanName;
    if (cleanDistrict !== undefined) {
      existing.district = cleanDistrict;
    }
    farmersById.set(existing.id, existing);
    return existing;
  }

  const id = `farmer_${crypto.createHash('sha256').update(mobileDigits).digest('hex').slice(0, 16)}`;
  const profile: FarmerProfile = {
    id,
    name: cleanName,
    mobile: mobileDigits,
    district: cleanDistrict,
    createdAt: new Date().toISOString(),
  };
  farmersByMobile.set(mobileDigits, profile);
  farmersById.set(id, profile);
  return profile;
}

export function getFarmerHistory(farmerId: string): HistoryRecord[] {
  return [...(historyByFarmer.get(farmerId) ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function addFarmerHistoryRecord(farmerId: string, record: HistoryRecord): HistoryRecord {
  const list = historyByFarmer.get(farmerId) ?? [];
  const next = [{ ...record, farmerId }, ...list];
  historyByFarmer.set(farmerId, next);
  return next[0];
}

export function updateFarmerHistoryRecord(
  farmerId: string,
  recordId: string,
  patch: { saved?: boolean; notes?: string },
): HistoryRecord | null {
  const list = historyByFarmer.get(farmerId);
  if (!list) return null;
  const idx = list.findIndex((item) => item.id === recordId);
  if (idx === -1) return null;
  const current = list[idx];
  const updated: HistoryRecord = {
    ...current,
    saved: typeof patch.saved === 'boolean' ? patch.saved : current.saved,
    notes: typeof patch.notes === 'string' ? patch.notes.slice(0, 500) : current.notes,
  };
  list[idx] = updated;
  return updated;
}

export function deleteFarmerHistoryRecord(farmerId: string, recordId: string): boolean {
  const list = historyByFarmer.get(farmerId);
  if (!list) return false;
  const next = list.filter((item) => item.id !== recordId);
  if (next.length === list.length) return false;
  historyByFarmer.set(farmerId, next);
  return true;
}

export function findFarmerHistoryRecord(farmerId: string, recordId: string): HistoryRecord | null {
  const list = historyByFarmer.get(farmerId);
  if (!list) return null;
  return list.find((item) => item.id === recordId) ?? null;
}
