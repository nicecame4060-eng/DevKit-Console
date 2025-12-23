import net from 'net';
import chalk from 'chalk';

export function portCmd(program) {
  const cmd = program
    .command('port')
    .description('Port utilities');

  cmd
    .command('check <port>')
    .description('Check if port is available')
    .action(async (port) => {
      const portNum = parseInt(port);
      const isAvailable = await checkPort(portNum);
      
      if (isAvailable) {
        console.log(chalk.green(`✓ Port ${portNum} is available`));
      } else {
        console.log(chalk.red(`✗ Port ${portNum} is in use`));
      }
    });

  cmd
    .command('find')
    .description('Find an available port')
    .option('-s, --start <port>', 'Start port', '3000')
    .option('-e, --end <port>', 'End port', '9000')
    .action(async (options) => {
      const start = parseInt(options.start);
      const end = parseInt(options.end);
      
      for (let port = start; port <= end; port++) {
        if (await checkPort(port)) {
          console.log(chalk.green(`✓ Available port: ${port}`));
          return;
        }
      }
      console.log(chalk.red('No available ports found in range'));
    });
}

function checkPort(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close();
      resolve(true);
    });
    server.listen(port);
  });
}
