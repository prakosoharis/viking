const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

// Passwords are stored as "scrypt$<salt>$<hash>" using Node's built-in scrypt (no native dependency needed)
const KEY_LENGTH = 64;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = await scrypt(password, salt, KEY_LENGTH);
  return `scrypt$${salt}$${hash.toString('hex')}`;
}

async function verifyPassword(password, stored) {
  if (typeof password !== 'string' || !stored) return false;

  const [scheme, salt, hashHex] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !hashHex) return false;

  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(password, salt, expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

// Returns an error message when the password is not acceptable, otherwise null
function validatePassword(password) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return `Password must be at most ${MAX_PASSWORD_LENGTH} characters`;
  }
  return null;
}

// Password resets use a 6-digit code sent by email; only its hash (tied to the account) is stored
function hashResetCode(accountId, code) {
  return crypto.createHash('sha256').update(`${accountId}:${code}`).digest('hex');
}

function createResetCode(accountId) {
  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  return { code, codeHash: hashResetCode(accountId, code) };
}

function resetCodeMatches(accountId, code, storedHash) {
  if (!storedHash || !/^\d{6}$/.test(String(code))) return false;
  const expected = Buffer.from(storedHash, 'hex');
  const actual = Buffer.from(hashResetCode(accountId, code), 'hex');
  return expected.length === actual.length && crypto.timingSafeEqual(actual, expected);
}

module.exports = {
  MIN_PASSWORD_LENGTH,
  hashPassword,
  verifyPassword,
  validatePassword,
  createResetCode,
  resetCodeMatches
};
