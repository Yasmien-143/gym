import { Member, Trainer, Payment, GymSettings, Session } from '../types';

const STORAGE_KEYS = {
  MEMBERS: 'cofit_members',
  TRAINERS: 'cofit_trainers',
  PAYMENTS: 'cofit_payments',
  SETTINGS: 'cofit_settings',
  SESSIONS: 'cofit_sessions',
};

const defaultSettings: GymSettings = {
  address: '123 Fitness Ave, Makati City, Metro Manila, Philippines',
  phone: '+63 (02) 8888-9999',
  email: 'contact@cofit.com',
  operatingHours: 'Mon-Sun: 24/7 Access',
};

// INITIALIZE EMPTY ARRAYS - System starts with ZERO users
if (!localStorage.getItem(STORAGE_KEYS.MEMBERS)) {
  localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.TRAINERS)) {
  localStorage.setItem(STORAGE_KEYS.TRAINERS, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
  localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.SESSIONS)) {
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify([]));
}
if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
}

// Master Admin is the only pre-existing record
if (!localStorage.getItem('cofit_admin')) {
  localStorage.setItem('cofit_admin', JSON.stringify({ email: 'admin@cofit.com', password: 'adminpassword' }));
}

export const getMembers = (): Member[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMBERS) || '[]');
export const saveMembers = (members: Member[]) => localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));

export const getTrainers = (): Trainer[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.TRAINERS) || '[]');
export const saveTrainers = (trainers: Trainer[]) => localStorage.setItem(STORAGE_KEYS.TRAINERS, JSON.stringify(trainers));

export const getPayments = (): Payment[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
export const savePayments = (payments: Payment[]) => localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));

export const getSessions = (): Session[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSIONS) || '[]');
export const saveSessions = (sessions: Session[]) => localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));

export const getSettings = (): GymSettings => JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || JSON.stringify(defaultSettings));
export const saveSettings = (settings: GymSettings) => localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));

export const addMember = (member: Member) => {
  const members = getMembers();
  members.push(member);
  saveMembers(members);
};

export const addSession = (session: Session) => {
  const sessions = getSessions();
  sessions.push(session);
  saveSessions(sessions);
};

export const addPayment = (payment: Payment) => {
  const payments = getPayments();
  payments.unshift(payment);
  savePayments(payments);
};

export const updateMember = (id: string, updates: Partial<Member>) => {
  const members = getMembers();
  const index = members.findIndex(m => m.id === id);
  if (index !== -1) {
    members[index] = { ...members[index], ...updates };
    saveMembers(members);
  }
};

export const updateTrainer = (id: string, updates: Partial<Trainer>) => {
  const trainers = getTrainers();
  const index = trainers.findIndex(t => t.id === id);
  if (index !== -1) {
    trainers[index] = { ...trainers[index], ...updates };
    saveTrainers(trainers);
  }
};
