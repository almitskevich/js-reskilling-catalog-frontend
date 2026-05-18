import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import esbuild from 'esbuild';

const port = Number(process.env.PORT) || 5173;
const root = 'dist';

await import('./build.js');

const context = await esbuild.context({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  target: ['es2020'],
  sourcemap: true,
  outfile: 'dist/assets/app.js',
  loader: {
    '.js': 'jsx'
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('development')
  }
});

await context.watch();

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host}`);
  const safePath = normalize(url.pathname).replace(/^(\.\.[/\\])+/, '');
  const requestedPath = safePath === '/' ? '/index.html' : safePath;
  const filePath = join(root, requestedPath);

  try {
    const fileStat = await stat(filePath);
    const content = fileStat.isFile() ? await readFile(filePath) : await readFile(join(root, 'index.html'));
    response.writeHead(200, {
      'Content-Type': contentTypes[extname(filePath)] ?? 'application/octet-stream'
    });
    response.end(content);
  } catch {
    const index = await readFile(join(root, 'index.html'));
    response.writeHead(200, { 'Content-Type': contentTypes['.html'] });
    response.end(index);
  }
});

server.listen(port, '127.0.0.1', () => {
  console.info(`Frontend dev server listening at http://127.0.0.1:${port}`);
});

const closeGracefully = async () => {
  await context.dispose();
  server.close(() => process.exit(0));
};

process.on('SIGINT', closeGracefully);
process.on('SIGTERM', closeGracefully);
