import fs from 'fs';
import chalk from 'chalk';

export function base64Cmd(program) {
  const cmd = program
    .command('base64')
    .description('Encode/decode base64');

  cmd
    .command('encode <input>')
    .description('Encode string or file to base64')
    .option('-f, --file', 'Input is a file path')
    .action((input, options) => {
      let data = input;
      if (options.file && fs.existsSync(input)) {
        data = fs.readFileSync(input);
      }
      const encoded = Buffer.from(data).toString('base64');
      console.log(chalk.green(encoded));
    });

  cmd
    .command('decode <input>')
    .description('Decode base64 string')
    .action((input) => {
      try {
        const decoded = Buffer.from(input, 'base64').toString('utf-8');
        console.log(chalk.green(decoded));
      } catch (err) {
        console.error(chalk.red('Invalid base64 string'));
        process.exit(1);
      }
    });
}
