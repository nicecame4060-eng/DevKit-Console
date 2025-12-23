import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

const templates = {
  node: `# Dependencies
node_modules/
package-lock.json
yarn.lock
pnpm-lock.yaml

# Build
dist/
build/
.next/
out/

# Environment
.env
.env.local
.env.*.local

# IDE
.idea/
.vscode/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Coverage
coverage/
.nyc_output/
`,

  python: `# Byte-compiled
__pycache__/
*.py[cod]
*$py.class
*.so

# Virtual environments
venv/
env/
.venv/
.env/

# Distribution
dist/
build/
*.egg-info/
.eggs/

# IDE
.idea/
.vscode/
*.swp

# Environment
.env
.env.local

# Testing
.pytest_cache/
.coverage
htmlcov/
.tox/

# Jupyter
.ipynb_checkpoints/
`,

  go: `# Binaries
*.exe
*.exe~
*.dll
*.so
*.dylib

# Build
/bin/
/build/

# Test
*.test
*.out
coverage.txt

# Dependency
/vendor/

# IDE
.idea/
.vscode/
*.swp

# Environment
.env
`,

  java: `# Compiled
*.class
*.jar
*.war
*.ear

# Build
target/
build/
out/

# IDE
.idea/
*.iml
.eclipse/
.settings/
.project
.classpath
.vscode/

# Logs
*.log

# OS
.DS_Store
Thumbs.db
`
};

export function gitignoreCmd(program) {
  program
    .command('gitignore [type]')
    .description('Generate .gitignore file')
    .option('-l, --list', 'List available templates')
    .option('-o, --output <path>', 'Output path', '.gitignore')
    .option('-a, --append', 'Append to existing file')
    .action((type, options) => {
      if (options.list) {
        console.log(chalk.cyan('Available templates:'));
        Object.keys(templates).forEach(t => console.log(`  - ${t}`));
        return;
      }

      if (!type) {
        type = detectProjectType();
        console.log(chalk.cyan(`Detected project type: ${type}`));
      }

      if (!templates[type]) {
        console.error(chalk.red(`Unknown template: ${type}`));
        console.log('Use --list to see available templates');
        process.exit(1);
      }

      const content = templates[type];
      const outputPath = options.output;

      if (options.append && fs.existsSync(outputPath)) {
        fs.appendFileSync(outputPath, '\n' + content);
        console.log(chalk.green(`✓ Appended to ${outputPath}`));
      } else {
        fs.writeFileSync(outputPath, content);
        console.log(chalk.green(`✓ Created ${outputPath}`));
      }
    });
}

function detectProjectType() {
  if (fs.existsSync('package.json')) return 'node';
  if (fs.existsSync('requirements.txt') || fs.existsSync('pyproject.toml')) return 'python';
  if (fs.existsSync('go.mod')) return 'go';
  if (fs.existsSync('pom.xml') || fs.existsSync('build.gradle')) return 'java';
  return 'node';
}
