#!/usr/bin/env node

'use strict';

require('dotenv').config();

const { Command } = require('commander');

const program = new Command();

program
  .name('insighta')
  .description('Insighta CLI Tool')
  .version('1.0.0');

/* REGISTER COMMANDS */
require('../src/commands/auth')(program);
require('../src/commands/whoami')(program);
require('../src/commands/profiles')(program);
require('../src/commands/admin')(program);

program.parse(process.argv);



// #!/usr/bin/env node

// 'use strict';

// const { Command } = require('commander');
// const program = new Command();

// // Import commands
// const authCommands = require('../src/commands/auth');
// const profileCommands = require('../src/commands/profiles');

// program
//   .name('insighta')
//   .description('Insighta CLI Tool')
//   .version('1.0.0');

// // Register commands
// authCommands(program);
// profileCommands(program);

// program.parse(process.argv);