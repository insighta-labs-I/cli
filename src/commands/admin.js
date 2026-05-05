'use strict';

const API = require('../utils/api');
const { requireRole } = require('../utils/guard');
const { handleError } = require('../utils/error');
const UI = require('../utils/ui');

module.exports = function (program) {
const admin = program.command('admin').description('Admin operations');

admin
.command('stats')
.description('View system stats')
.action(async () => {
await requireRole('admin');

  try {
    const res = await API.get('/api/admin/stats');
    UI.success('System stats loaded\n');
      console.log('\n SYSTEM STATS\n');
    console.log(res.data.data);
  } catch (err) {
    handleError(err);
    UI.error(err.message);
  }
});

};


// 'use strict';

// const API = require('../utils/api');
// const { requireRole } = require('../utils/roleGuard');
// const { handleError } = require('../utils/error');

// module.exports = (program) => {
//   const cmd = program.command('admin');

//   cmd
//     .command('stats')
//     .description('Admin stats')
//     .action(async () => {
//       await requireRole('admin');

//       try {
//         const res = await API.get('/api/admin');

//         console.log(res.data);
//       } catch (err) {
//         handleError(err);
//       }
//     });
// };