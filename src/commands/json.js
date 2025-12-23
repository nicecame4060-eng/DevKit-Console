import fs from 'fs';
import chalk from 'chalk';

export function jsonCmd(program) {
  program
    .command('json <input>')
    .description('Format and validate JSON (file path or string)')
    .option('-m, --minify', 'Minify JSON')
    .option('-s, --spaces <n>', 'Indentation spaces', '2')
    .action((input, options) => {
      try {
        let jsonStr = input;
        
        if (fs.existsSync(input)) {
          jsonStr = fs.readFileSync(input, 'utf-8');
        }
        
        const parsed = JSON.parse(jsonStr);
        const spaces = options.minify ? 0 : parseInt(options.spaces);
        const output = JSON.stringify(parsed, null, spaces);
        
        console.log(chalk.green('✓ Valid JSON\n'));
        console.log(output);
      } catch (err) {
        console.error(chalk.red('✗ Invalid JSON:'), err.message);
        process.exit(1);
      }
    });
}
