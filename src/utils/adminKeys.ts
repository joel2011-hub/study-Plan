export interface AdminAccessKey {
  id: string;
  key: string;
  name: string;
  role: 'admin' | 'viewer' | 'superadmin';
  createdAt: string;
  createdBy: string;
}

export const MASTER_ADMIN_KEY = 'MARIE7-ADMIN-KEY';
export const MASTER_SUPERADMIN_KEY = 'SUPERADMIN-2026';

const STORAGE_KEY = 'marie_admin_access_keys_v1';

export function getAdminAccessKeys(): AdminAccessKey[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}

  // Default initial keys
  const defaults: AdminAccessKey[] = [
    {
      id: 'default-super',
      key: MASTER_ADMIN_KEY,
      name: 'Primary Administrator',
      role: 'superadmin',
      createdAt: new Date().toISOString(),
      createdBy: 'System',
    },
  ];
  saveAdminAccessKeys(defaults);
  return defaults;
}

export function saveAdminAccessKeys(keys: AdminAccessKey[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  } catch {}
}

export function generateAdminKey(
  name: string,
  role: 'admin' | 'viewer',
  createdBy = 'Admin',
): AdminAccessKey {
  const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
  const key = `MARIE-ADMIN-${randomSuffix}`;
  const newEntry: AdminAccessKey = {
    id: `key-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    key,
    name: name.trim() || 'Educator',
    role,
    createdAt: new Date().toISOString(),
    createdBy,
  };

  const existing = getAdminAccessKeys();
  const updated = [newEntry, ...existing];
  saveAdminAccessKeys(updated);
  return newEntry;
}

export function revokeAdminKey(id: string): void {
  const existing = getAdminAccessKeys();
  const filtered = existing.filter((k) => k.id !== id && k.role !== 'superadmin');
  saveAdminAccessKeys(filtered);
}

export function verifyAdminKey(inputKey: string): { isValid: boolean; name?: string; role?: string; isSuperadmin?: boolean } {
  const clean = inputKey.trim();
  if (!clean) return { isValid: false };

  if (clean === MASTER_ADMIN_KEY || clean === MASTER_SUPERADMIN_KEY) {
    return {
      isValid: true,
      name: 'Primary Administrator',
      role: 'superadmin',
      isSuperadmin: true,
    };
  }

  const keys = getAdminAccessKeys();
  const found = keys.find((k) => k.key === clean);
  if (found) {
    return {
      isValid: true,
      name: found.name,
      role: found.role,
      isSuperadmin: found.role === 'superadmin',
    };
  }

  return { isValid: false };
}
