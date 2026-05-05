'use strict';

const fs = require('fs');
const path = require('path');

const FILE = path.join(process.cwd(), '.insighta.json');

async function saveCredentials(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

async function getCredentials() {
  if (!fs.existsSync(FILE)) return null;
  return JSON.parse(fs.readFileSync(FILE));
}

async function clearCredentials() {
  if (fs.existsSync(FILE)) fs.unlinkSync(FILE);
}

module.exports = {
  saveCredentials,
  getCredentials,
  clearCredentials,
};


// 'use strict';

// const fs = require('fs-extra');
// const os = require('os');
// const path = require('path');

// const DIR = path.join(os.homedir(), '.insighta');
// const FILE = path.join(DIR, 'credentials.json');

// async function saveCredentials(data) {
//   await fs.ensureDir(DIR);
//   await fs.writeJson(FILE, data, { spaces: 2 });
// }

// async function getCredentials() {
//   if (!(await fs.pathExists(FILE))) return null;
//   return fs.readJson(FILE);
// }

// async function clearCredentials() {
//   if (await fs.pathExists(FILE)) {
//     await fs.remove(FILE);
//   }
// }

// module.exports = {
//   saveCredentials,
//   getCredentials,
//   clearCredentials,
// };