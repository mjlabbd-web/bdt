import { DemoUser } from '../types/platform';

const USERS_KEY = 'a9pay_demo_users_v1';
const SESSION_KEY = 'a9pay_demo_session_v1';

interface StoredAccount {
  user: DemoUser;
  password: string;
}

const DEFAULT_DEMO_USER: DemoUser = {
  id: '123456',
  username: 'MemberA9PAY',
  phone: '01912345150',
  vipLevel: 2,
  exp: 119387,
  inviteCode: 'A914831303616',
  createdAt: '2026-12-01T08:00:00Z',
  isGuest: false,
};

function readStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredAccount[];
  } catch {
    return [];
  }
}

function writeStoredAccounts(accounts: StoredAccount[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(accounts));
}

export function getInitialSessionUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      return JSON.parse(raw) as DemoUser;
    }
  } catch {
    // fallback to default demo user for immediate preview
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(DEFAULT_DEMO_USER));
  return DEFAULT_DEMO_USER;
}

export function registerWithPhone(params: {
  phone: string;
  password: string;
  confirmPassword: string;
  inviteCode?: string;
}): { ok: boolean; user?: DemoUser; error?: string } {
  const cleanPhone = params.phone.replace(/\s+/g, '');
  if (!/^[0-9+]{8,15}$/.test(cleanPhone)) {
    return { ok: false, error: 'Please enter a valid phone number (8-15 digits).' };
  }
  if (params.password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }
  if (params.password !== params.confirmPassword) {
    return { ok: false, error: 'Password and Confirm Password do not match.' };
  }

  const accounts = readStoredAccounts();
  if (accounts.some((acc) => acc.user.phone === cleanPhone)) {
    return { ok: false, error: 'This phone number is already registered in demo storage.' };
  }

  const randomId = String(Math.floor(100000 + Math.random() * 899999));
  const newUser: DemoUser = {
    id: randomId,
    username: `User${randomId}`,
    phone: cleanPhone,
    vipLevel: 1,
    exp: 1250,
    inviteCode: `A9${randomId}${Math.floor(1000 + Math.random() * 8999)}`,
    createdAt: new Date().toISOString(),
  };

  accounts.push({ user: newUser, password: params.password });
  writeStoredAccounts(accounts);
  localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  return { ok: true, user: newUser };
}

export function loginWithPhone(params: {
  phone: string;
  password: string;
}): { ok: boolean; user?: DemoUser; error?: string } {
  const cleanPhone = params.phone.replace(/\s+/g, '');
  if (!cleanPhone || !params.password) {
    return { ok: false, error: 'Enter both phone number and password.' };
  }

  if (cleanPhone === DEFAULT_DEMO_USER.phone && params.password === '123456') {
    localStorage.setItem(SESSION_KEY, JSON.stringify(DEFAULT_DEMO_USER));
    return { ok: true, user: DEFAULT_DEMO_USER };
  }

  const accounts = readStoredAccounts();
  const match = accounts.find(
    (acc) => acc.user.phone === cleanPhone && acc.password === params.password
  );

  if (!match) {
    return { ok: false, error: 'Invalid phone number or password.' };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(match.user));
  return { ok: true, user: match.user };
}

export function continueAsDemoUser(): DemoUser {
  localStorage.setItem(SESSION_KEY, JSON.stringify(DEFAULT_DEMO_USER));
  return DEFAULT_DEMO_USER;
}

export function logoutDemoSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function updateDemoUserProfile(updated: DemoUser): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
}
