import crypto from 'crypto';
import fs from 'fs';
import chalk from 'chalk';

export function hashCmd(program) {
  program
    .command('hash <input>')
    .description('Hash string or file')
    .option('-a, --algorithm <alg>', 'Algorithm: md5, sha1, sha256, sha512', 'sha256')
    .option('-f, --file', 'Input is a file path')
    .action((input, options) => {
      const alg = options.algorithm.toLowerCase();
      const supported = ['md5', 'sha1', 'sha256', 'sha512'];
      
      if (!supported.includes(alg)) {
        console.error(chalk.red(`Unsupported algorithm. Use: ${supported.join(', ')}`));
        process.exit(1);
      }

      let data = input;
      if (options.file) {
        if (!fs.existsSync(input)) {
          console.error(chalk.red('File not found'));
          process.exit(1);
        }
        data = fs.readFileSync(input);
      }

      const hash = crypto.createHash(alg).update(data).digest('hex');
      console.log(chalk.cyan(`${alg.toUpperCase()}:`), hash);
    });
}
