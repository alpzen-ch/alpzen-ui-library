// Installs the packed package in temporary apps with React 18 and 19, then checks
// types, server rendering and a client bundle. Run `npm run build` first.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const packageDir = join(import.meta.dirname, '..');
const workDir = await mkdtemp(join(tmpdir(), 'alpzen-package-'));

const app = `
import { createRef } from 'react';
import { AlpzenProvider, alpzenDarkTheme, Button } from '@alpzen/react-components';

const ref = createRef<HTMLButtonElement>();
export const App = () => (
  <AlpzenProvider theme={alpzenDarkTheme} density="compact">
    <Button ref={ref} appearance="primary" icon={<svg />}>Works</Button>
    <Button as="a" href="/docs">Docs</Button>
    {/* @ts-expect-error href needs as="a" */}
    <Button href="/docs">Wrong</Button>
  </AlpzenProvider>
);
`;

const server = `
import { renderToString } from 'react-dom/server';
import { createElement } from 'react';
import { AlpzenProvider, Button, Dialog, DialogSurface, Menu, MenuItem, MenuPopover, MenuTrigger, ToastProvider, createDOMRenderer, RendererProvider, renderToStyleElements } from '@alpzen/react-components';

// React reports problems on the server only as console errors.
console.error = (...args) => { throw new Error(args.join(' ')); };
const renderer = createDOMRenderer();
const html = renderToString(
  createElement(RendererProvider, { renderer },
    createElement(AlpzenProvider, null, createElement(Button, { appearance: 'primary' }, 'Works'),
      createElement(Dialog, { defaultOpen: true }, createElement(DialogSurface, null, 'Dialog works')),
      createElement(Menu, { defaultOpen: true }, createElement(MenuTrigger, null, createElement(Button, null, 'Menu')),
        createElement(MenuPopover, null, createElement(MenuItem, null, 'Item works'))),
      createElement(ToastProvider, null, 'Toast works'))));
const css = renderToString(createElement('div', null, renderToStyleElements(renderer)));
if (!html.includes('Dialog works') || !html.includes('Item works') || !html.includes('Toast works') || !html.includes('>Works</button>') || !css.includes('--alp-colorBrandBackground')) {
  throw new Error('Unexpected server output: ' + html + css);
}
`;

const tsconfig = (module, moduleResolution) => ({
  compilerOptions: {
    module,
    moduleResolution,
    target: 'ES2022',
    lib: ['ES2022', 'DOM'],
    jsx: 'react-jsx',
    strict: true,
    noEmit: true,
    types: [],
  },
  files: ['app.tsx'],
});

const testReact = async (version, tarball) => {
  const dir = join(workDir, `react-${version}`);
  await mkdir(dir);
  const json = (name, value) => writeFile(join(dir, name), JSON.stringify(value));
  await Promise.all([
    json('package.json', { private: true, type: 'module' }),
    json('tsconfig.json', tsconfig('ESNext', 'Bundler')),
    json('tsconfig.node.json', tsconfig('NodeNext', 'NodeNext')),
    writeFile(join(dir, 'app.tsx'), app),
    writeFile(join(dir, 'server.mjs'), server),
    writeFile(
      join(dir, 'client.tsx'),
      `import { createRoot } from 'react-dom/client'; import { App } from './app'; createRoot(document.body).render(<App />);`,
    ),
    writeFile(join(dir, 'index.html'), '<script type="module" src="/client.tsx"></script>'),
  ]);
  const packages = ['react', 'react-dom', '@types/react', '@types/react-dom'];
  await run(
    'npm',
    [
      'install',
      '--no-audit',
      '--no-fund',
      '--prefer-offline',
      tarball,
      'typescript@~6.0.0',
      'vite@8',
    ].concat(packages.map((name) => `${name}@${version}`)),
    { cwd: dir },
  );
  await Promise.all([
    run('npx', ['tsc', '-p', 'tsconfig.json'], { cwd: dir }),
    run('npx', ['tsc', '-p', 'tsconfig.node.json'], { cwd: dir }),
    run('node', ['server.mjs'], { cwd: dir }),
    run('npx', ['vite', 'build'], { cwd: dir }),
  ]);
  console.log(`React ${version}: types, server rendering and client bundle work`);
};

try {
  const button = await readFile(join(packageDir, 'dist/components/Button/Button.js'), 'utf8');
  if (!/^["']use client["']/.test(button)) {
    throw new Error('The build dropped the "use client" directive');
  }
  const { stdout } = await run('npm', ['pack', '--json', '--pack-destination', workDir], {
    cwd: packageDir,
  });
  const packed = JSON.parse(stdout);
  const { filename } = Array.isArray(packed) ? packed[0] : Object.values(packed)[0];
  const results = await Promise.allSettled(
    [18, 19].map((version) => testReact(version, join(workDir, filename))),
  );
  for (const { reason } of results.filter(({ status }) => status === 'rejected')) {
    console.error(reason.message, reason.stdout, reason.stderr);
    process.exitCode = 1;
  }
} finally {
  await rm(workDir, { recursive: true, force: true });
}
