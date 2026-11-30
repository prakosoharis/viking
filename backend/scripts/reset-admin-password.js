// Emergency access to the admin dashboard: gives an admin a new random password,
// creating the admin if it doesn't exist. Prints the new password once.
//
// On the server:  docker compose exec backend node scripts/reset-admin-password.js <username>
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const crypto = require('crypto');
const mongoose = require('mongoose');
const { hashPassword } = require('../passwords');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:admin123@localhost:27017/invoice_db?authSource=admin';

async function main() {
  const username = String(process.argv[2] || '').toLowerCase().trim();
  if (!username) {
    console.error('Usage: node scripts/reset-admin-password.js <username>');
    process.exit(1);
  }

  const password = crypto.randomBytes(12).toString('base64url');

  await mongoose.connect(MONGODB_URI);
  // Same collection and fields as the Admin model in server.js
  const result = await mongoose.connection.collection('admins').updateOne(
    { username },
    {
      $set: { password_hash: await hashPassword(password), password_changed_at: new Date() },
      $setOnInsert: { username, created_by: 'reset script', created_at: new Date() }
    },
    { upsert: true }
  );
  await mongoose.disconnect();

  console.log(result.upsertedCount ? `Admin "${username}" created.` : `Password reset for admin "${username}".`);
  console.log(`New password: ${password}`);
  console.log('Log in and change it under "Change password". Other sessions of this admin are logged out.');
}

main().catch((error) => {
  console.error('Failed:', error.message);
  process.exit(1);
});
