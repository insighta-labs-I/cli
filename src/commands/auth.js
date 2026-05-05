'use strict';

require('dotenv').config();

const open = async (url) => {
  const mod = await import('open');
  return mod.default(url);
};

const getOra = async () => {
  const mod = await import('ora');
  return mod.default;
};

const { login } = require('../services/auth');
const { saveCredentials, clearCredentials } = require('../utils/storage');

module.exports = function (program) {
  program
    .command('login')
    .description('Login to Insighta')
    .action(async () => {
      const ora = await getOra();
      const spinner = ora('Preparing login...').start();

      try {
        const auth = await login();

        spinner.stop();

        console.log('\nOpening browser for GitHub login...\n');
        console.log(auth.authUrl);

        await open(auth.authUrl).catch(() => {
          console.log('\n⚠️ Open manually:\n', auth.authUrl);
        });

        const spinner2 = ora('Waiting for authentication...').start();

        const data = await auth.listen(); // 🔥 THIS IS THE FIX

        await saveCredentials(data);

        spinner2.succeed(`Logged in as @${data.user.username}`);
      } catch (err) {
        console.log('\n❌ Login failed\n');
        console.error(err.message || err);
      }
    });

  program
    .command('logout')
    .action(async () => {
      await clearCredentials();
      console.log('Logged out');
    });
};


// 'use strict';

// require('dotenv').config();

// /* ESM SAFE IMPORTS */
// const open = async (url) => {
//   const mod = await import('open');
//   return mod.default(url);
// };

// const getOra = async () => {
//   const mod = await import('ora');
//   return mod.default;
// };

// const { login } = require('../services/auth');
// const { saveCredentials, clearCredentials } = require('../utils/storage');

// module.exports = function (program) {
//   program
//     .command('login')
//     .description('Login to Insighta')
//     .action(async () => {
//       const ora = await getOra();
//       const spinner = ora('Preparing login...').start();

//       try {
//         const { authUrl, completeLogin } = await login();

//         spinner.stop();

//         console.log('\nOpening browser for GitHub login...\n');
//         console.log(authUrl);

//         try {
//           await open(authUrl);
//         } catch {
//           console.log('\n⚠️ Open manually:\n', authUrl);
//         }

//         const spinner2 = ora('Waiting for authentication...').start();

//         const data = await completeLogin();

//         await saveCredentials(data);

//         spinner2.succeed(`Logged in as @${data.user.username}`);
//       } catch (err) {
//         console.log('\n❌ Login failed\n');
//         console.error(err.response?.data || err.message);
//       }
//     });

//   program
//     .command('logout')
//     .action(async () => {
//       await clearCredentials();
//       console.log('Logged out');
//     });
// };



// 'use strict';

// require('dotenv').config();

// /* =========================
// FIX: ESM IMPORTS
// ========================= */
// const open = (...args) =>
// import('open').then((m) => m.default(...args));

//   const getOra = async () => {
// const mod = await import('ora');
// return mod.default;
// };

// const { login } = require('../services/auth');
// const {
// saveCredentials,
// clearCredentials,
// } = require('../utils/storage');

// module.exports = function (program) {
// program
// .command('login')
// .description('Login to Insighta')
// .action(async () => {
// const ora = await getOra();
// const spinner = ora('Preparing login...').start();

//   try {
//     const { authUrl, completeLogin } = await login();

//     spinner.stop();

//     console.log('\nOpening browser for GitHub login...\n');
//     console.log(authUrl);

//     /* =========================
//        OPEN BROWSER SAFELY
//     ========================= */
//     try {
//       await open(authUrl);
//     } catch {
//       console.log('\n⚠️ Could not open browser automatically.');
//       console.log('👉 Open manually:\n', authUrl);
//     }

//     const spinner2 = ora('Waiting for authentication...').start();

//     const data = await completeLogin();

//     await saveCredentials(data);

//     spinner2.succeed(`Logged in as @${data.user.username}`);
//   } catch (err) {
//     console.log('\n❌ Login failed\n');
//     console.error(err.message || err);
//   }
// });


// program
// .command('logout')
// .description('Logout')
// .action(async () => {
// await clearCredentials();
// console.log('Logged out');
// });
// };



// 'use strict';

// module.exports = function (program) {
//   program
//     .command('login')
//     .description('Login to Insighta')
//     .action(() => {
//       console.log('Login flow coming next...');
//     });

//   program
//     .command('logout')
//     .description('Logout from Insighta')
//     .action(() => {
//       console.log('Logout flow coming...');
//     });

//   program
//     .command('whoami')
//     .description('Check current user')
//     .action(() => {
//       console.log('User info coming...');
//     });
// };