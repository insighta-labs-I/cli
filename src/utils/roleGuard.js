'use strict';

const { getCredentials } = require('./storage');

async function requireRole(role) {
  const creds = await getCredentials();

  if (!creds) {
    console.log('... Not logged in');
    process.exit(1);
  }

  if (creds.user.role !== role) {
    console.log(`... Access denied. Requires ${role} role`);
    process.exit(1);
  }
}

module.exports = { requireRole };