'use strict';

const { getCredentials } = require('../utils/storage');
const { handleError } = require('../utils/error');
const UI = require('../utils/ui');

module.exports = function (program) {
program
.command('whoami')
.description('Check current user')
.action(async () => {
const creds = await getCredentials();

  if (!creds) {
    return UI.error('Not logged in');
  }

  console.log(`Logged in as @${creds.user.username}`);

      UI.success(`@${creds.user.username}`);
    console.log(`Role: ${creds.user.role}`);
});


};
