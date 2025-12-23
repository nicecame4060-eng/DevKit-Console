import crypto from 'crypto';
import chalk from 'chalk';

export function uuidCmd(program) {
  program
    .command('uuid')
    .description('Generate UUID')
    .option('-n, --count <n>', 'Number of UUIDs to generate', '1')
    .option('-u, --uppercase', 'Uppercase output')
    .action((options) => {
      const count = parseInt(options.count);
      
      for (let i = 0; i < count; i++) {
        let uuid = crypto.randomUUID();
        if (options.uppercase) uuid = uuid.toUpperCase();
        console.log(chalk.cyan(uuid));
      }
    });
}
