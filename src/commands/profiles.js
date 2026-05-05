'use strict';

const API = require('../utils/api');
const fs = require('fs');
const { requireRole } = require('../utils/guard');
const { handleError } = require('../utils/error');
const UI = require('../utils/ui');

module.exports = function (program) {
const profiles = program
.command('profiles')
.description('Profile operations');

/* =========================
LIST PROFILES
========================= */
profiles
.command('list')
.option('--page <number>')
.option('--limit <number>')
.description('List profiles')
.action(async (opts) => {
try {
const res = await API.get('/api/profiles', {
params: {
page: opts.page || 1,
limit: opts.limit || 10,
},
});

      console.table(res.data.data);

      UI.info(`\nPage ${res.data.page} of ${res.data.total_pages}\n`);
      UI.table(res.data.data);
    } catch (err) {
      handleError(err);
      UI.error(err.response?.data?.message || err.message);
    }
  // } catch (err) {
  //   handleError(err);
  // }
});

/* =========================
EXPORT CSV
========================= */
profiles
.command('export')
.description('Export profiles as CSV')
.action(async () => {
try {
const res = await API.get('/api/profiles/export?format=csv', {
responseType: 'stream',
});


    const file = `profiles_${Date.now()}.csv`;
    const writer = fs.createWriteStream(file);

    res.data.pipe(writer);

    writer.on('finish', () => {
      console.log(`✅ Exported to ${file}`);
    });
  } catch (err) {
    handleError(err);
  }
});


/* =========================
GET PROFILE
========================= */
profiles
.command('get <id>')
.description('Get profile by ID')
.action(async (id) => {
try {
const res = await API.get(`/api/profiles/${id}`);
console.log(res.data.data);
} catch (err) {
handleError(err);
}
});

/* =========================
CREATE PROFILE (ADMIN)
========================= */
profiles
.command('create')
.requiredOption('--name <name>', 'Name of profile')
.description('Create profile (admin only)')
.action(async (options) => {
await requireRole('admin');
try {
const res = await API.post('/api/profiles', {
name: options.name,
});

    console.log('✅ Created:', res.data.data);
  } catch (err) {
    handleError(err);
  }
});

/* =========================
SEARCH
========================= */
profiles
.command('search <query>')
.description('Search profiles')
.action(async (query) => {
try {
const res = await API.get('/api/profiles/search', {
params: { q: query },
});

    console.table(res.data.data);
  } catch (err) {
    handleError(err);
  }
});


};




// 'use strict';

// module.exports = function (program) {
//   const profiles = program.command('profiles').description('Profile operations');

//   profiles
//     .command('list')
//     .description('List profiles')
//     .action(() => {
//       console.log('Fetching profiles...');
//     });

//   profiles
//     .command('get <id>')
//     .description('Get profile by ID')
//     .action((id) => {
//       console.log(`Fetching profile ${id}`);
//     });

//   profiles
//     .command('create')
//     .requiredOption('--name <name>', 'Name of profile')
//     .description('Create profile')
//     .action((options) => {
//       console.log(`Creating profile: ${options.name}`);
//     });

//   profiles
//     .command('search <query>')
//     .description('Search profiles')
//     .action((query) => {
//       console.log(`Searching: ${query}`);
//     });

//   profiles
//     .command('export')
//     .option('--format <format>', 'Export format (csv)')
//     .description('Export profiles')
//     .action((options) => {
//       console.log(`Exporting as ${options.format}`);
//     });
// };