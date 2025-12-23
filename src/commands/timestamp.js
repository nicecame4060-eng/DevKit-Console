import chalk from 'chalk';

export function timestampCmd(program) {
  const cmd = program
    .command('timestamp')
    .alias('ts')
    .description('Timestamp utilities');

  cmd
    .command('now')
    .description('Current timestamp')
    .option('-m, --ms', 'Include milliseconds')
    .action((options) => {
      const ts = options.ms ? Date.now() : Math.floor(Date.now() / 1000);
      console.log(chalk.cyan('Timestamp:'), ts);
      console.log(chalk.cyan('Date:'), new Date().toISOString());
    });

  cmd
    .command('to-date <timestamp>')
    .description('Convert timestamp to date')
    .action((timestamp) => {
      let ts = parseInt(timestamp);
      if (ts < 1e12) ts *= 1000; // seconds to ms
      
      const date = new Date(ts);
      if (isNaN(date.getTime())) {
        console.error(chalk.red('Invalid timestamp'));
        process.exit(1);
      }
      
      console.log(chalk.cyan('ISO:'), date.toISOString());
      console.log(chalk.cyan('Local:'), date.toLocaleString());
      console.log(chalk.cyan('UTC:'), date.toUTCString());
    });

  cmd
    .command('to-ts <date>')
    .description('Convert date to timestamp')
    .option('-m, --ms', 'Output in milliseconds')
    .action((dateStr, options) => {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) {
        console.error(chalk.red('Invalid date'));
        process.exit(1);
      }
      
      const ts = options.ms ? date.getTime() : Math.floor(date.getTime() / 1000);
      console.log(chalk.cyan('Timestamp:'), ts);
    });
}
