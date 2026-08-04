// Auth + client data store backed by localStorage.
// Simulates a full client lifecycle: signup -> verify -> login -> onboarding ->
// agreement -> admin approval -> projects assigned.

import { SEED_PROJECTS, SEED_REFERRALS, SEED_ACTIVITIES, SEED_NOTIFICATIONS } from '@/data/seed';

const USERS_KEY = 'mhtechin_users';
const SESSION_KEY = 'mhtechin_session';
const DATA_KEY = 'mhtechin_data';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function writeSession(session) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}

function readData() {
  try {
    return JSON.parse(localStorage.getItem(DATA_KEY)) || {};
  } catch {
    return {};
  }
}

function writeData(data) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function genId(prefix = 'ID') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function genReferralCode(name = '') {
  const base = (name.replace(/[^a-zA-Z]/g, '') || 'MH').slice(0, 4).toUpperCase();
  return `${base}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function defaultClientData(user) {
  return {
    onboarding: null,
    agreement: {
      number: genId('MH-AGR'),
      status: 'Pending',
      signedDate: null,
      acceptedTerms: false,
      signature: null,
    },
    approval: 'Not Submitted',
    projects: [],
    referrals: [...SEED_REFERRALS],
    referralPoints: SEED_REFERRALS.filter((r) => r.status === 'Successful').reduce((s, r) => s + r.points, 0),
    referralCode: genReferralCode(user?.name || ''),
    activities: [...SEED_ACTIVITIES],
    notifications: [...SEED_NOTIFICATIONS],
    tickets: [],
    profile: {
      memberId: `MH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      memberSince: new Date().toISOString(),
      emailVerified: false,
    },
  };
}

export function signup({ name, email, password }) {
  const users = readUsers();
  if (users.some((u) => u.email === email)) {
    return { error: 'An account with this email already exists.' };
  }
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const user = {
    id: genId('U'),
    name,
    email,
    password,
    otp,
    verified: false,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeUsers(users);
  return { ok: true, otp };
}

export function verifyEmail({ email, otp }) {
  const users = readUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return { error: 'No account found for this email.' };
  if (user.otp !== otp) return { error: 'Incorrect verification code.' };
  user.verified = true;
  user.otp = null;
  writeUsers(users);
  return { ok: true };
}

export function resendOtp({ email }) {
  const users = readUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return { error: 'No account found for this email.' };
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  user.otp = otp;
  writeUsers(users);
  return { ok: true, otp };
}

export function login({ email, password }) {
  const users = readUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return { error: 'No account found. Please sign up first.' };
  if (user.password !== password) return { error: 'Incorrect password.' };
  if (!user.verified) return { error: 'Please verify your email before logging in.', unverified: true, email };
  writeSession({ userId: user.id, email: user.email });
  const data = readData();
  if (!data[user.id]) {
    data[user.id] = defaultClientData(user);
    writeData(data);
  } else {
    data[user.id].profile = { ...data[user.id].profile, emailVerified: true };
    writeData(data);
  }
  return { ok: true };
}

export function logout() {
  writeSession(null);
}

export function getSessionUser() {
  const session = readSession();
  if (!session) return null;
  const users = readUsers();
  return users.find((u) => u.id === session.userId) || null;
}

export function getClientData() {
  const user = getSessionUser();
  if (!user) return null;
  const data = readData();
  if (!data[user.id]) {
    data[user.id] = defaultClientData(user);
    writeData(data);
  }
  return { user, data: data[user.id] };
}

export function saveClientData(updater) {
  const user = getSessionUser();
  if (!user) return null;
  const data = readData();
  if (!data[user.id]) data[user.id] = defaultClientData(user);
  data[user.id] = updater(data[user.id]);
  writeData(data);
  return { user, data: data[user.id] };
}

export function submitOnboarding(payload) {
  return saveClientData((d) => {
    const next = { ...d };
    next.onboarding = { ...payload, submittedAt: new Date().toISOString() };
    next.approval = 'Submitted';
    next.activities = [
      { id: genId('a'), icon: 'ClipboardCheck', text: 'Onboarding details submitted', time: 'just now' },
      ...next.activities,
    ];
    return next;
  });
}

export function signAgreement({ signature, acceptedTerms }) {
  return saveClientData((d) => ({
    ...d,
    agreement: {
      ...d.agreement,
      status: 'Signed',
      signedDate: new Date().toISOString(),
      acceptedTerms,
      signature,
    },
    activities: [
      { id: genId('a'), icon: 'FileText', text: `Agreement ${d.agreement.number} was signed`, time: 'just now' },
      ...d.activities,
    ],
  }));
}

// Simulate admin assigning projects after agreement is signed.
// Called automatically when the user opens the dashboard with a signed agreement
// and no projects yet.
export function maybeAssignProjects() {
  return saveClientData((d) => {
    if (d.agreement.status === 'Signed' && d.approval !== 'Approved' && d.projects.length === 0) {
      return {
        ...d,
        approval: 'Approved',
        projects: SEED_PROJECTS,
        activities: [
          { id: genId('a'), icon: 'Rocket', text: 'Your project has been assigned by MHTECHIN', time: 'just now' },
          ...d.activities,
        ],
        notifications: [
          { id: genId('n'), title: 'Project assigned', body: 'Your project has been approved and assigned.', time: 'now', read: false },
          ...d.notifications,
        ],
      };
    }
    return d;
  });
}

export function updateProfile(profile) {
  return saveClientData((d) => {
    const next = { ...d, profile: { ...d.profile, ...profile } };
    return next;
  });
}

export function updateUserName(name) {
  const user = getSessionUser();
  if (!user) return null;
  const users = readUsers();
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx >= 0) {
    users[idx].name = name;
    writeUsers(users);
  }
  return getSessionUser();
}

export function raiseTicket(ticket) {
  return saveClientData((d) => ({
    ...d,
    tickets: [
      { id: genId('TKT'), ...ticket, status: 'Open', createdAt: new Date().toISOString() },
      ...d.tickets,
    ],
    activities: [
      { id: genId('a'), icon: 'LifeBuoy', text: `Support ticket "${ticket.subject}" was raised`, time: 'just now' },
      ...d.activities,
    ],
  }));
}

export function markNotificationRead(id) {
  return saveClientData((d) => ({
    ...d,
    notifications: d.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
  }));
}

export function markAllNotificationsRead() {
  return saveClientData((d) => ({
    ...d,
    notifications: d.notifications.map((n) => ({ ...n, read: true })),
  }));
}
