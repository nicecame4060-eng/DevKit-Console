import os from 'os';
import https from 'https';
import chalk from 'chalk';

export function ipCmd(program) {
  program
    .command('ip')
    .description('Show IP addresses')
    .option('-e, --external', 'Show external IP only')
    .option('-l, --local', 'Show local IP only')
    .action(async (options) => {
      if (!options.external) {
        const localIPs = getLocalIPs();
        console.log(chalk.cyan('Local IPs:'));
        localIPs.forEach(ip => console.log(`  ${ip.name}: ${chalk.green(ip.address)}`));
      }

      if (!options.local) {
        if (!options.external) console.log();
        console.log(chalk.cyan('External IP:'));
        try {
          const externalIP = await getExternalIP();
          console.log(`  ${chalk.green(externalIP)}`);
        } catch {
          console.log(chalk.red('  Could not fetch external IP'));
        }
      }
    });
}

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const results = [];
  
  for (const [name, addrs] of Object.entries(interfaces)) {
    for (const addr of addrs) {
      if (addr.family === 'IPv4' && !addr.internal) {
        results.push({ name, address: addr.address });
      }
    }
  }
  return results;
}

function getExternalIP() {
  return new Promise((resolve, reject) => {
    https.get('https://api.ipify.org', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data.trim()));
    }).on('error', reject);
  });
}
