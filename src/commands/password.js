import crypto from 'crypto';
import chalk from 'chalk';

export function passwordCmd(program) {
  program
    .command('password')
    .alias('pwd')
    .description('Generate secure password')
    .option('-l, --length <n>', 'Password length', '16')
    .option('-n, --count <n>', 'Number of passwords', '1')
    .option('--no-symbols', 'Exclude symbols')
    .option('--no-numbers', 'Exclude numbers')
    .option('--no-uppercase', 'Exclude uppercase')
    .action((options) => {
      const length = parseInt(options.length);
      const count = parseInt(options.count);
      
      let chars = 'abcdefghijklmnopqrstuvwxyz';
      if (options.uppercase !== false) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (options.numbers !== false) chars += '0123456789';
      if (options.symbols !== false) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
      
      for (let i = 0; i < count; i++) {
        const password = generatePassword(length, chars);
        console.log(chalk.green(password));
      }
    });
}

function generatePassword(length, chars) {
  const bytes = crypto.randomBytes(length);
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars[bytes[i] % chars.length];
  }
  return password;
}
