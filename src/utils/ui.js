'use strict';

const chalk = require('chalk');
const Table = require('cli-table3');

function success(msg) {
  console.log(chalk.green(`✔ ${msg}`));
}

function error(msg) {
  console.log(chalk.red(`❌ ${msg}`));
}

function info(msg) {
  console.log(chalk.blue(msg));
}

function table(data) {
  if (!data || data.length === 0) {
    console.log(chalk.yellow('No data found'));
    return;
  }

  const headers = Object.keys(data[0]);

  const t = new Table({
    head: headers,
  });

  data.forEach((row) => {
    t.push(headers.map((h) => row[h]));
  });

  console.log(t.toString());
}

module.exports = { success, error, info, table };