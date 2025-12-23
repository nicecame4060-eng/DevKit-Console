#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { jsonCmd } from './commands/json.js';
import { uuidCmd } from './commands/uuid.js';
import { base64Cmd } from './commands/base64.js';
import { hashCmd } from './commands/hash.js';
import { portCmd } from './commands/port.js';
import { ipCmd } from './commands/ip.js';
import { timestampCmd } from './commands/timestamp.js';
import { passwordCmd } from './commands/password.js';
import { gitignoreCmd } from './commands/gitignore.js';

const program = new Command();

program
  .name('devkit')
  .description(chalk.cyan('🛠️  Swiss army knife CLI for developers'))
  .version('1.0.0');

jsonCmd(program);
uuidCmd(program);
base64Cmd(program);
hashCmd(program);
portCmd(program);
ipCmd(program);
timestampCmd(program);
passwordCmd(program);
gitignoreCmd(program);

program.parse();
