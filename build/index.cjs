#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const net = require('net');
const http = require('http');
const https = require('https');
const readline = require('readline');
const path = require('path');
const url = require('url');

// === LANGUAGE ===
let LANG = 'ru';

const texts = {
  en: {
    devToolkit: 'Developer Toolkit',
    selectOption: 'Select option: ',
    pressEnter: '\nPress Enter to continue...',
    bye: '\nBye! 👋',
    invalidChoice: 'Invalid choice',
    menuMore: 'More tools...',
    menuBack: 'Back',
  },
  ru: {
    devToolkit: 'Инструменты разработчика',
    selectOption: 'Выбери опцию: ',
    pressEnter: '\nНажми Enter чтобы продолжить...',
    bye: '\nПока! 👋',
    invalidChoice: 'Неверный выбор',
    menuMore: 'Ещё инструменты...',
    menuBack: 'Назад',
  }
};

const t = (key) => texts[LANG][key] || texts['en'][key] || key;

// === THEME ===
const colors = {
  black: '\x1b[30m', red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m',
  blue: '\x1b[34m', magenta: '\x1b[35m', cyan: '\x1b[36m', white: '\x1b[37m',
  brightBlack: '\x1b[90m', brightRed: '\x1b[91m', brightGreen: '\x1b[92m', brightYellow: '\x1b[93m',
  brightBlue: '\x1b[94m', brightMagenta: '\x1b[95m', brightCyan: '\x1b[96m', brightWhite: '\x1b[97m',
  bgBlack: '\x1b[40m', reset: '\x1b[0m', bold: '\x1b[1m',
};

const chalk = {
  green: (s) => `${colors.green}${s}${colors.reset}`,
  red: (s) => `${colors.red}${s}${colors.reset}`,
  cyan: (s) => `${colors.cyan}${s}${colors.reset}`,
  yellow: (s) => `${colors.yellow}${s}${colors.reset}`,
  magenta: (s) => `${colors.magenta}${s}${colors.reset}`,
  gray: (s) => `${colors.brightBlack}${s}${colors.reset}`,
  white: (s) => `${colors.brightWhite}${s}${colors.reset}`,
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(resolve => rl.question(q, resolve));
const clearScreen = () => process.stdout.write('\x1b[2J\x1b[H');
const pressEnter = async () => await ask(t('pressEnter'));

// === MENU ===
const menuItems = {
  page1: [
    { key: '1', name: { en: 'UUID Generator', ru: 'Генератор UUID' }, fn: 'uuid' },
    { key: '2', name: { en: 'Password Generator', ru: 'Генератор паролей' }, fn: 'password' },
    { key: '3', name: { en: 'Base64 Enc/Dec', ru: 'Base64 Код/Декод' }, fn: 'base64' },
    { key: '4', name: { en: 'Hash String', ru: 'Хеширование' }, fn: 'hash' },
    { key: '5', name: { en: 'JSON Formatter', ru: 'Формат JSON' }, fn: 'json' },
    { key: '6', name: { en: 'Timestamp Tools', ru: 'Timestamp' }, fn: 'timestamp' },
    { key: '7', name: { en: 'IP Addresses', ru: 'IP адреса' }, fn: 'ip' },
    { key: '8', name: { en: 'Port Checker', ru: 'Проверка порта' }, fn: 'port' },
    { key: '9', name: { en: 'Gitignore Gen', ru: 'Создать .gitignore' }, fn: 'gitignore' },
    { key: '10', name: { en: 'Dockerfile Gen', ru: 'Создать Dockerfile' }, fn: 'dockerfile' },
  ],
  page2: [
    { key: '1', name: { en: 'JWT Decoder', ru: 'JWT Декодер' }, fn: 'jwt' },
    { key: '2', name: { en: 'Regex Tester', ru: 'Тест Regex' }, fn: 'regex' },
    { key: '3', name: { en: 'HTTP Client', ru: 'HTTP Клиент' }, fn: 'http' },
    { key: '4', name: { en: 'Env Generator', ru: 'Генератор .env' }, fn: 'env' },
    { key: '5', name: { en: 'Lorem Ipsum', ru: 'Lorem Ipsum' }, fn: 'lorem' },
    { key: '6', name: { en: 'Color Converter', ru: 'Конвертер цветов' }, fn: 'color' },
    { key: '7', name: { en: 'URL Encode/Decode', ru: 'URL Код/Декод' }, fn: 'urlencode' },
    { key: '8', name: { en: 'QR Code (ASCII)', ru: 'QR Код (ASCII)' }, fn: 'qr' },
    { key: '9', name: { en: 'Escape/Unescape', ru: 'Escape/Unescape' }, fn: 'escape' },
    { key: '10', name: { en: 'Diff Checker', ru: 'Сравнение текста' }, fn: 'diff' },
  ]
};

let currentPage = 1;


async function showMenu() {
  clearScreen();
  const r = chalk.red, c = chalk.cyan, m = chalk.magenta, w = chalk.white, g = chalk.gray, y = chalk.yellow;
  
  console.log();
  console.log(r('  ███╗   ██╗') + c('██╗ ██████╗███████╗') + m('  ██████╗ █████╗ ███╗   ███╗███████╗'));
  console.log(r('  ████╗  ██║') + c('██║██╔════╝██╔════╝') + m(' ██╔════╝██╔══██╗████╗ ████║██╔════╝'));
  console.log(r('  ██╔██╗ ██║') + c('██║██║     █████╗  ') + m(' ██║     ███████║██╔████╔██║█████╗  '));
  console.log(r('  ██║╚██╗██║') + c('██║██║     ██╔══╝  ') + m(' ██║     ██╔══██║██║╚██╔╝██║██╔══╝  '));
  console.log(r('  ██║ ╚████║') + c('██║╚██████╗███████╗') + m(' ╚██████╗██║  ██║██║ ╚═╝ ██║███████╗'));
  console.log(r('  ╚═╝  ╚═══╝') + c('╚═╝ ╚═════╝╚══════╝') + m('  ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝'));
  console.log();
  console.log(g('                 ═══ ' + t('devToolkit') + ' ═══  [' + currentPage + '/2]'));
  console.log();
  
  const items = currentPage === 1 ? menuItems.page1 : menuItems.page2;
  console.log(c('    ┌─────────────────────────┬─────────────────────────┐'));
  for (let i = 0; i < 5; i++) {
    const left = items[i];
    const right = items[i + 5];
    const lName = left.name[LANG].padEnd(19);
    const rName = right.name[LANG].padEnd(19);
    const lKey = left.key.padStart(2);
    const rKey = right.key.padStart(2);
    console.log(c('    │') + w(` [${lKey}] `) + lName + c('│') + w(` [${rKey}] `) + rName + c('│'));
  }
  console.log(c('    ├─────────────────────────┴─────────────────────────┤'));
  console.log(c('    │') + y(`  [N] ${t('menuMore')}  [L] Lang  [0] ${LANG === 'ru' ? 'Выход' : 'Exit'}`) + '       ' + c('│'));
  console.log(c('    └───────────────────────────────────────────────────┘'));
  console.log();
}

// === TOOLS PAGE 1 ===

async function uuidTool() {
  clearScreen();
  console.log(chalk.cyan('=== UUID Generator ===\n'));
  const count = await ask(LANG === 'ru' ? 'Сколько UUID? (1): ' : 'How many? (1): ');
  const n = parseInt(count) || 1;
  console.log();
  for (let i = 0; i < n; i++) console.log(chalk.green(crypto.randomUUID()));
  await pressEnter();
}

async function passwordTool() {
  clearScreen();
  console.log(chalk.cyan('=== Password Generator ===\n'));
  const length = await ask(LANG === 'ru' ? 'Длина (16): ' : 'Length (16): ');
  const count = await ask(LANG === 'ru' ? 'Количество (1): ' : 'Count (1): ');
  const symbols = await ask(LANG === 'ru' ? 'Символы? (y/n): ' : 'Symbols? (y/n): ');
  
  const len = parseInt(length) || 16;
  const n = parseInt(count) || 1;
  let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  if (symbols.toLowerCase() !== 'n') chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  console.log();
  for (let i = 0; i < n; i++) {
    const bytes = crypto.randomBytes(len);
    let pwd = '';
    for (let j = 0; j < len; j++) pwd += chars[bytes[j] % chars.length];
    console.log(chalk.green(pwd));
  }
  await pressEnter();
}

async function base64Tool() {
  clearScreen();
  console.log(chalk.cyan('=== Base64 ===\n'));
  console.log('1. Encode\n2. Decode');
  const choice = await ask('\n> ');
  const input = await ask(LANG === 'ru' ? 'Текст: ' : 'Text: ');
  console.log();
  if (choice === '1') {
    console.log(chalk.green(Buffer.from(input).toString('base64')));
  } else {
    try { console.log(chalk.green(Buffer.from(input, 'base64').toString('utf-8'))); }
    catch { console.log(chalk.red('Invalid base64')); }
  }
  await pressEnter();
}

async function hashTool() {
  clearScreen();
  console.log(chalk.cyan('=== Hash ===\n'));
  console.log('Algorithms: md5, sha1, sha256, sha512');
  const alg = await ask('Algorithm (sha256): ') || 'sha256';
  const input = await ask(LANG === 'ru' ? 'Текст: ' : 'Text: ');
  try {
    const hash = crypto.createHash(alg).update(input).digest('hex');
    console.log('\n' + chalk.cyan(alg.toUpperCase() + ':'), hash);
  } catch { console.log(chalk.red('Unsupported algorithm')); }
  await pressEnter();
}

async function jsonTool() {
  clearScreen();
  console.log(chalk.cyan('=== JSON Formatter ===\n'));
  const input = await ask('JSON: ');
  try {
    const parsed = JSON.parse(input);
    console.log(chalk.green('\n✓ Valid JSON:\n'));
    console.log(JSON.stringify(parsed, null, 2));
  } catch (e) { console.log(chalk.red('\n✗ Invalid: ') + e.message); }
  await pressEnter();
}

async function timestampTool() {
  clearScreen();
  console.log(chalk.cyan('=== Timestamp ===\n'));
  console.log('1. Now\n2. Timestamp → Date\n3. Date → Timestamp');
  const choice = await ask('\n> ');
  console.log();
  if (choice === '1') {
    console.log(chalk.cyan('Unix:'), Math.floor(Date.now() / 1000));
    console.log(chalk.cyan('MS:'), Date.now());
    console.log(chalk.cyan('ISO:'), new Date().toISOString());
  } else if (choice === '2') {
    const ts = await ask('Timestamp: ');
    let t = parseInt(ts); if (t < 1e12) t *= 1000;
    const d = new Date(t);
    console.log(chalk.cyan('ISO:'), d.toISOString());
    console.log(chalk.cyan('Local:'), d.toLocaleString());
  } else if (choice === '3') {
    const ds = await ask('Date (2024-01-15): ');
    const d = new Date(ds);
    if (!isNaN(d.getTime())) console.log(chalk.cyan('Timestamp:'), Math.floor(d.getTime() / 1000));
    else console.log(chalk.red('Invalid date'));
  }
  await pressEnter();
}


async function ipTool() {
  clearScreen();
  console.log(chalk.cyan('=== IP Addresses ===\n'));
  const interfaces = os.networkInterfaces();
  console.log(chalk.cyan('Local:'));
  for (const [name, addrs] of Object.entries(interfaces)) {
    for (const addr of addrs) {
      if (addr.family === 'IPv4' && !addr.internal) {
        console.log(`  ${name}: ${chalk.green(addr.address)}`);
      }
    }
  }
  console.log(chalk.cyan('\nExternal:'));
  try {
    const ip = await new Promise((res, rej) => {
      https.get('https://api.ipify.org', (r) => {
        let d = ''; r.on('data', c => d += c); r.on('end', () => res(d.trim()));
      }).on('error', rej);
    });
    console.log('  ' + chalk.green(ip));
  } catch { console.log(chalk.red('  Failed to fetch')); }
  await pressEnter();
}

async function portTool() {
  clearScreen();
  console.log(chalk.cyan('=== Port Checker ===\n'));
  const port = await ask('Port: ');
  const portNum = parseInt(port);
  const available = await new Promise((res) => {
    const srv = net.createServer();
    srv.once('error', () => res(false));
    srv.once('listening', () => { srv.close(); res(true); });
    srv.listen(portNum);
  });
  console.log();
  if (available) console.log(chalk.green(`✓ Port ${portNum} is available`));
  else console.log(chalk.red(`✗ Port ${portNum} is in use`));
  await pressEnter();
}

async function gitignoreTool() {
  clearScreen();
  console.log(chalk.cyan('=== Gitignore Generator ===\n'));
  const dir = await ask(LANG === 'ru' ? 'Директория (. = текущая): ' : 'Directory (. = current): ') || '.';
  if (!fs.existsSync(dir)) { console.log(chalk.red('Directory not found!')); await pressEnter(); return; }
  
  console.log('\nTemplates: node, python, go, java, rust');
  const type = await ask('Template (node): ') || 'node';
  
  const templates = {
    node: `node_modules/\ndist/\nbuild/\n.env\n.env.*\n*.log\ncoverage/\n.DS_Store\n.idea/\n.vscode/`,
    python: `__pycache__/\n*.py[cod]\nvenv/\n.env/\n.venv/\ndist/\n*.egg-info/\n.pytest_cache/\n.coverage`,
    go: `*.exe\n/bin/\n/vendor/\n*.test\ncoverage.txt\n.env`,
    java: `*.class\ntarget/\n*.jar\n*.war\n.idea/\n*.iml\n.settings/`,
    rust: `target/\nCargo.lock\n**/*.rs.bk`
  };
  
  if (!templates[type]) { console.log(chalk.red('Unknown template')); await pressEnter(); return; }
  console.log(chalk.green('\nContent:\n') + templates[type]);
  
  const save = await ask('\nSave? (y/n): ');
  if (save.toLowerCase() === 'y') {
    fs.writeFileSync(path.join(dir, '.gitignore'), templates[type]);
    console.log(chalk.green('✓ Saved!'));
  }
  await pressEnter();
}

async function dockerfileTool() {
  clearScreen();
  console.log(chalk.cyan('=== Dockerfile Generator ===\n'));
  const dir = await ask(LANG === 'ru' ? 'Директория с package.json: ' : 'Directory with package.json: ') || '.';
  const pkgPath = path.join(dir, 'package.json');
  
  if (!fs.existsSync(pkgPath)) { console.log(chalk.red('package.json not found!')); await pressEnter(); return; }
  
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  const name = pkg.name || 'app';
  const nodeVer = pkg.engines?.node?.match(/\d+/)?.[0] || '20';
  
  const dockerfile = `FROM node:${nodeVer}-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]`;

  const dockerignore = `node_modules\n.git\n.env\n*.log\nDockerfile\n.dockerignore`;
  
  console.log(chalk.cyan('\nApp: ') + name);
  console.log(chalk.green('\nDockerfile:\n') + dockerfile);
  
  const save = await ask('\nSave? (y/n): ');
  if (save.toLowerCase() === 'y') {
    fs.writeFileSync(path.join(dir, 'Dockerfile'), dockerfile);
    fs.writeFileSync(path.join(dir, '.dockerignore'), dockerignore);
    console.log(chalk.green('✓ Dockerfile + .dockerignore saved!'));
  }
  await pressEnter();
}

// === TOOLS PAGE 2 ===

async function jwtTool() {
  clearScreen();
  console.log(chalk.cyan('=== JWT Decoder ===\n'));
  const token = await ask('JWT Token: ');
  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('Invalid JWT format');
    
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString());
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
    
    console.log(chalk.cyan('\nHeader:'));
    console.log(JSON.stringify(header, null, 2));
    console.log(chalk.cyan('\nPayload:'));
    console.log(JSON.stringify(payload, null, 2));
    
    if (payload.exp) {
      const exp = new Date(payload.exp * 1000);
      const now = new Date();
      console.log(chalk.cyan('\nExpires:'), exp.toLocaleString());
      if (exp < now) console.log(chalk.red('⚠ TOKEN EXPIRED!'));
      else console.log(chalk.green('✓ Token is valid'));
    }
    if (payload.iat) console.log(chalk.cyan('Issued:'), new Date(payload.iat * 1000).toLocaleString());
  } catch (e) { console.log(chalk.red('\n✗ Invalid JWT: ') + e.message); }
  await pressEnter();
}

async function regexTool() {
  clearScreen();
  console.log(chalk.cyan('=== Regex Tester ===\n'));
  const pattern = await ask('Regex pattern: ');
  const flags = await ask('Flags (g, i, m): ') || 'g';
  const text = await ask('Test string: ');
  
  try {
    const regex = new RegExp(pattern, flags);
    const matches = text.match(regex);
    console.log(chalk.cyan('\nPattern:'), `/${pattern}/${flags}`);
    if (matches && matches.length > 0) {
      console.log(chalk.green(`\n✓ ${matches.length} match(es):`));
      matches.forEach((m, i) => console.log(`  ${i + 1}. "${m}"`));
    } else {
      console.log(chalk.yellow('\n✗ No matches'));
    }
    
    // Test replace
    const replace = await ask('\nReplace with (or Enter to skip): ');
    if (replace) {
      const result = text.replace(regex, replace);
      console.log(chalk.cyan('Result:'), result);
    }
  } catch (e) { console.log(chalk.red('\n✗ Invalid regex: ') + e.message); }
  await pressEnter();
}


async function httpTool() {
  clearScreen();
  console.log(chalk.cyan('=== HTTP Client ===\n'));
  console.log('1. GET\n2. POST\n3. PUT\n4. DELETE');
  const method = ['GET', 'POST', 'PUT', 'DELETE'][(await ask('\n> ')) - 1] || 'GET';
  const urlStr = await ask('URL: ');
  
  let body = null;
  if (method !== 'GET' && method !== 'DELETE') {
    body = await ask('Body (JSON): ');
  }
  const headerStr = await ask('Headers (key:value, comma separated): ');
  
  try {
    const parsedUrl = new URL(urlStr);
    const isHttps = parsedUrl.protocol === 'https:';
    const lib = isHttps ? https : http;
    
    const headers = { 'Content-Type': 'application/json' };
    if (headerStr) {
      headerStr.split(',').forEach(h => {
        const [k, v] = h.split(':').map(s => s.trim());
        if (k && v) headers[k] = v;
      });
    }
    
    console.log(chalk.cyan(`\n${method} ${urlStr}...`));
    
    const result = await new Promise((resolve, reject) => {
      const req = lib.request(parsedUrl, { method, headers }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
      });
      req.on('error', reject);
      if (body) req.write(body);
      req.end();
    });
    
    const statusColor = result.status < 400 ? chalk.green : chalk.red;
    console.log(statusColor(`\nStatus: ${result.status}`));
    console.log(chalk.cyan('Headers:'), JSON.stringify(result.headers, null, 2));
    console.log(chalk.cyan('\nBody:'));
    try { console.log(JSON.stringify(JSON.parse(result.body), null, 2)); }
    catch { console.log(result.body.substring(0, 1000)); }
  } catch (e) { console.log(chalk.red('\n✗ Error: ') + e.message); }
  await pressEnter();
}

async function envTool() {
  clearScreen();
  console.log(chalk.cyan('=== Env Generator ===\n'));
  const dir = await ask(LANG === 'ru' ? 'Директория: ' : 'Directory: ') || '.';
  
  console.log('\n1. Create from template\n2. Generate secrets for existing .env.example');
  const choice = await ask('\n> ');
  
  if (choice === '1') {
    console.log('\nTemplates: node, django, laravel, generic');
    const tpl = await ask('Template (generic): ') || 'generic';
    
    const templates = {
      generic: `# App
APP_NAME=myapp
APP_ENV=development
APP_DEBUG=true
APP_PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mydb
DB_USER=user
DB_PASSWORD=${crypto.randomBytes(16).toString('hex')}

# Secrets
SECRET_KEY=${crypto.randomBytes(32).toString('hex')}
JWT_SECRET=${crypto.randomBytes(32).toString('hex')}`,
      node: `NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/db
JWT_SECRET=${crypto.randomBytes(32).toString('hex')}
SESSION_SECRET=${crypto.randomBytes(32).toString('hex')}`,
      django: `DEBUG=True
SECRET_KEY=${crypto.randomBytes(50).toString('base64').substring(0, 50)}
DATABASE_URL=postgresql://user:pass@localhost:5432/db
ALLOWED_HOSTS=localhost,127.0.0.1`,
      laravel: `APP_NAME=Laravel
APP_ENV=local
APP_KEY=base64:${crypto.randomBytes(32).toString('base64')}
APP_DEBUG=true
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=`
    };
    
    const content = templates[tpl] || templates.generic;
    console.log(chalk.green('\n.env content:\n') + content);
    
    const save = await ask('\nSave? (y/n): ');
    if (save.toLowerCase() === 'y') {
      fs.writeFileSync(path.join(dir, '.env'), content);
      console.log(chalk.green('✓ Saved!'));
    }
  } else if (choice === '2') {
    const examplePath = path.join(dir, '.env.example');
    if (!fs.existsSync(examplePath)) {
      console.log(chalk.red('.env.example not found!'));
      await pressEnter();
      return;
    }
    
    let content = fs.readFileSync(examplePath, 'utf-8');
    // Replace empty values with generated secrets
    content = content.replace(/^(.*SECRET.*|.*KEY.*|.*PASSWORD.*)=\s*$/gm, (match, key) => {
      return `${key}=${crypto.randomBytes(32).toString('hex')}`;
    });
    
    console.log(chalk.green('\nGenerated .env:\n') + content);
    const save = await ask('\nSave as .env? (y/n): ');
    if (save.toLowerCase() === 'y') {
      fs.writeFileSync(path.join(dir, '.env'), content);
      console.log(chalk.green('✓ Saved!'));
    }
  }
  await pressEnter();
}

async function loremTool() {
  clearScreen();
  console.log(chalk.cyan('=== Lorem Ipsum Generator ===\n'));
  
  const words = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'];
  
  console.log('1. Words\n2. Sentences\n3. Paragraphs');
  const type = await ask('\n> ');
  const count = parseInt(await ask('Count: ')) || 5;
  
  const randomWord = () => words[Math.floor(Math.random() * words.length)];
  const randomSentence = () => {
    const len = 8 + Math.floor(Math.random() * 12);
    let s = randomWord();
    s = s.charAt(0).toUpperCase() + s.slice(1);
    for (let i = 1; i < len; i++) s += ' ' + randomWord();
    return s + '.';
  };
  
  console.log(chalk.green('\nResult:\n'));
  if (type === '1') {
    const result = [];
    for (let i = 0; i < count; i++) result.push(randomWord());
    console.log(result.join(' '));
  } else if (type === '2') {
    for (let i = 0; i < count; i++) console.log(randomSentence());
  } else {
    for (let p = 0; p < count; p++) {
      const sentences = 4 + Math.floor(Math.random() * 4);
      let para = '';
      for (let i = 0; i < sentences; i++) para += randomSentence() + ' ';
      console.log(para.trim() + '\n');
    }
  }
  await pressEnter();
}


async function colorTool() {
  clearScreen();
  console.log(chalk.cyan('=== Color Converter ===\n'));
  console.log('1. HEX → RGB\n2. RGB → HEX\n3. HEX → HSL\n4. RGB → HSL');
  const choice = await ask('\n> ');
  
  const hexToRgb = (hex) => {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const num = parseInt(hex, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  };
  
  const rgbToHex = (r, g, b) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
  
  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };
  
  console.log();
  if (choice === '1') {
    const hex = await ask('HEX (#ff5500): ');
    const rgb = hexToRgb(hex);
    console.log(chalk.green(`\nRGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`));
  } else if (choice === '2') {
    const r = parseInt(await ask('R (0-255): '));
    const g = parseInt(await ask('G (0-255): '));
    const b = parseInt(await ask('B (0-255): '));
    console.log(chalk.green(`\nHEX: ${rgbToHex(r, g, b)}`));
  } else if (choice === '3') {
    const hex = await ask('HEX (#ff5500): ');
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    console.log(chalk.green(`\nHSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`));
  } else if (choice === '4') {
    const r = parseInt(await ask('R (0-255): '));
    const g = parseInt(await ask('G (0-255): '));
    const b = parseInt(await ask('B (0-255): '));
    const hsl = rgbToHsl(r, g, b);
    console.log(chalk.green(`\nHSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`));
  }
  await pressEnter();
}

async function urlencodeTool() {
  clearScreen();
  console.log(chalk.cyan('=== URL Encode/Decode ===\n'));
  console.log('1. Encode\n2. Decode');
  const choice = await ask('\n> ');
  const input = await ask('Text: ');
  
  console.log();
  if (choice === '1') {
    console.log(chalk.green('Encoded: ') + encodeURIComponent(input));
  } else {
    try { console.log(chalk.green('Decoded: ') + decodeURIComponent(input)); }
    catch { console.log(chalk.red('Invalid URL encoding')); }
  }
  await pressEnter();
}

async function qrTool() {
  clearScreen();
  console.log(chalk.cyan('=== QR Code (ASCII) ===\n'));
  const text = await ask('Text/URL: ');
  
  // Simple QR-like ASCII art (not real QR, but visual representation)
  console.log(chalk.green('\nQR Code for: ') + text);
  console.log();
  
  // Generate a simple hash-based pattern
  const hash = crypto.createHash('md5').update(text).digest('hex');
  const size = 21;
  
  console.log('█'.repeat(size + 4));
  console.log('██' + ' '.repeat(size) + '██');
  
  for (let y = 0; y < size; y++) {
    let row = '██';
    for (let x = 0; x < size; x++) {
      // Corner patterns (finder patterns)
      if ((x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7)) {
        if (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4) ||
            x === size - 1 || x === size - 7 || y === size - 1 || y === size - 7 ||
            (x >= size - 5 && x <= size - 3 && y >= 2 && y <= 4) ||
            (x >= 2 && x <= 4 && y >= size - 5 && y <= size - 3)) {
          row += '█';
        } else {
          row += ' ';
        }
      } else {
        // Data area - use hash to generate pattern
        const idx = (y * size + x) % 32;
        const bit = parseInt(hash[idx], 16) & (1 << ((y + x) % 4));
        row += bit ? '█' : ' ';
      }
    }
    console.log(row + '██');
  }
  
  console.log('██' + ' '.repeat(size) + '██');
  console.log('█'.repeat(size + 4));
  
  console.log(chalk.yellow('\n⚠ This is a visual representation, not a scannable QR code'));
  console.log(chalk.gray('For real QR codes, use online generators or qrcode npm package'));
  await pressEnter();
}

async function escapeTool() {
  clearScreen();
  console.log(chalk.cyan('=== Escape/Unescape ===\n'));
  console.log('1. HTML Escape\n2. HTML Unescape\n3. JSON Escape\n4. JSON Unescape\n5. SQL Escape');
  const choice = await ask('\n> ');
  const input = await ask('Text: ');
  
  const htmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  const htmlUnescape = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'");
  const jsonEscape = (s) => JSON.stringify(s).slice(1, -1);
  const jsonUnescape = (s) => JSON.parse(`"${s}"`);
  const sqlEscape = (s) => s.replace(/'/g, "''").replace(/\\/g, '\\\\');
  
  console.log();
  try {
    switch (choice) {
      case '1': console.log(chalk.green('Result: ') + htmlEscape(input)); break;
      case '2': console.log(chalk.green('Result: ') + htmlUnescape(input)); break;
      case '3': console.log(chalk.green('Result: ') + jsonEscape(input)); break;
      case '4': console.log(chalk.green('Result: ') + jsonUnescape(input)); break;
      case '5': console.log(chalk.green('Result: ') + sqlEscape(input)); break;
    }
  } catch (e) { console.log(chalk.red('Error: ') + e.message); }
  await pressEnter();
}

async function diffTool() {
  clearScreen();
  console.log(chalk.cyan('=== Diff Checker ===\n'));
  console.log('Enter two texts to compare:\n');
  const text1 = await ask('Text 1: ');
  const text2 = await ask('Text 2: ');
  
  console.log(chalk.cyan('\n=== Comparison ===\n'));
  
  if (text1 === text2) {
    console.log(chalk.green('✓ Texts are identical'));
  } else {
    console.log(chalk.yellow('✗ Texts are different\n'));
    
    // Simple character-by-character diff
    const maxLen = Math.max(text1.length, text2.length);
    let diff1 = '', diff2 = '';
    
    for (let i = 0; i < maxLen; i++) {
      const c1 = text1[i] || '';
      const c2 = text2[i] || '';
      if (c1 === c2) {
        diff1 += c1;
        diff2 += c2;
      } else {
        diff1 += chalk.red(c1 || '∅');
        diff2 += chalk.green(c2 || '∅');
      }
    }
    
    console.log(chalk.cyan('Text 1: ') + diff1);
    console.log(chalk.cyan('Text 2: ') + diff2);
    console.log(chalk.cyan('\nLength 1: ') + text1.length);
    console.log(chalk.cyan('Length 2: ') + text2.length);
  }
  await pressEnter();
}

async function selectLanguage() {
  clearScreen();
  console.log(chalk.cyan('=== Language / Язык ===\n'));
  console.log('1. English\n2. Русский');
  const choice = await ask('\n> ');
  if (choice === '1') LANG = 'en';
  else if (choice === '2') LANG = 'ru';
  console.log(chalk.green('\n✓ OK'));
  await pressEnter();
}


// === MAIN ===
const tools = {
  uuid: uuidTool,
  password: passwordTool,
  base64: base64Tool,
  hash: hashTool,
  json: jsonTool,
  timestamp: timestampTool,
  ip: ipTool,
  port: portTool,
  gitignore: gitignoreTool,
  dockerfile: dockerfileTool,
  jwt: jwtTool,
  regex: regexTool,
  http: httpTool,
  env: envTool,
  lorem: loremTool,
  color: colorTool,
  urlencode: urlencodeTool,
  qr: qrTool,
  escape: escapeTool,
  diff: diffTool,
};

async function main() {
  while (true) {
    await showMenu();
    const choice = await ask(t('selectOption'));
    const ch = choice.toLowerCase();
    
    if (ch === '0') {
      console.log(chalk.cyan(t('bye')));
      rl.close();
      process.exit(0);
    }
    
    if (ch === 'n') {
      currentPage = currentPage === 1 ? 2 : 1;
      continue;
    }
    
    if (ch === 'l') {
      await selectLanguage();
      continue;
    }
    
    const items = currentPage === 1 ? menuItems.page1 : menuItems.page2;
    const item = items.find(i => i.key === choice);
    
    if (item && tools[item.fn]) {
      await tools[item.fn]();
    } else {
      console.log(chalk.red(t('invalidChoice')));
      await pressEnter();
    }
  }
}

main().catch(console.error);
