import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MASTER_ADMIN_KEY,
  MASTER_SUPERADMIN_KEY,
  verifyAdminKey,
  generateAdminKey,
  revokeAdminKey,
  getAdminAccessKeys,
} from './adminKeys';

// Mock localStorage for node environment
if (typeof globalThis.localStorage === 'undefined') {
  let store: Record<string, string> = {};
  globalThis.localStorage = {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
    key: (i: number) => Object.keys(store)[i] || null,
    length: 0,
  } as unknown as Storage;
}

test('verifyAdminKey accurately verifies master keys', () => {
  const masterCheck = verifyAdminKey(MASTER_ADMIN_KEY);
  assert.equal(masterCheck.isValid, true);
  assert.equal(masterCheck.isSuperadmin, true);

  const superCheck = verifyAdminKey(MASTER_SUPERADMIN_KEY);
  assert.equal(superCheck.isValid, true);
  assert.equal(superCheck.isSuperadmin, true);

  const invalidCheck = verifyAdminKey('INVALID-KEY-1234');
  assert.equal(invalidCheck.isValid, false);
});

test('generateAdminKey creates valid verifiable keys and allows revoking', () => {
  const created = generateAdminKey('Marie Math Tutor', 'admin', 'Test Suite');
  assert.ok(created.key.startsWith('MARIE-ADMIN-'));
  assert.equal(created.name, 'Marie Math Tutor');

  const verifyCreated = verifyAdminKey(created.key);
  assert.equal(verifyCreated.isValid, true);
  assert.equal(verifyCreated.role, 'admin');

  // Verify list retrieval
  const list = getAdminAccessKeys();
  assert.ok(list.some((k) => k.key === created.key));

  // Revoke key
  revokeAdminKey(created.id);
  const verifyRevoked = verifyAdminKey(created.key);
  assert.equal(verifyRevoked.isValid, false);
});
