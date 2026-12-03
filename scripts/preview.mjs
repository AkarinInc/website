import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const value = process.env.PORT ?? '4173';
const port = Number(value);
if (!/^\d+$/.test(value) || !Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}
const root = await realpath(fileURLToPath(new URL('../out/', import.meta.url))).catch(() => {
  throw new Error('Static export not found. Run npm run build before npm run preview.');
});
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.wasm': 'application/wasm', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json',
};
async function inspect(candidate) {
  const file = await realpath(candidate);
  const within = relative(root, file);
  // Check the resolved path, not just its spelling: symlinks must stay inside out/.
  if (isAbsolute(within) || within === '..' || within.startsWith(`..${sep}`)) return null;
  return { file, info: await stat(file) };
}
if (!(await inspect(join(root, 'index.html')))?.info.isFile()) {
  throw new Error('out/index.html is missing or unsafe. Run npm run build first.');
}

const server = createServer(async (request, response) => {
  const send = (status, text) => {
    response.writeHead(status, {
      'Content-Type': 'text/plain; charset=utf-8', 'Content-Length': Buffer.byteLength(text),
    });
    response.end(request.method === 'HEAD' ? undefined : text);
  };
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Cache-Control', 'no-store');
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      return send(405, 'Method Not Allowed');
    }
    const raw = request.url ?? '';
    let pathname;
    try { pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
    catch { return send(400, 'Bad Request'); }
    // Reject before URL/path normalization, including Windows separators and ADS syntax.
    if (!pathname.startsWith('/') || pathname.startsWith('//') ||
        /[\u0000-\u001f\u007f\\:<>"|?*]/.test(pathname) ||
        pathname.split('/').some((part) => part.startsWith('.') || /[. ]$/.test(part))) {
      return send(404, 'Not Found');
    }
    let entry = await inspect(resolve(root, `.${pathname}`));
    if (entry?.info.isDirectory()) {
      entry = await inspect(join(entry.file, 'index.html'));
      if (entry?.info.isFile() && !pathname.endsWith('/')) {
        const query = raw.includes('?') ? raw.slice(raw.indexOf('?')) : '';
        response.setHeader('Location', `${encodeURI(pathname).replaceAll('#', '%23')}/${query}`);
        return send(308, 'Permanent Redirect');
      }
    }
    if (!entry?.info.isFile()) return send(404, 'Not Found');
    const contentType = mime[extname(entry.file).toLowerCase()] ?? 'application/octet-stream';
    const acceptsGzip = (request.headers['accept-encoding'] ?? '').split(',').some((value) => {
      const [encoding, quality = 'q=1'] = value.trim().split(/;\s*/);
      return encoding.trim().toLowerCase() === 'gzip' && Number(quality.replace(/^q=/, '')) > 0;
    });
    const compressed = entry.info.size > 1024 && acceptsGzip &&
      /^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/.test(contentType);
    response.setHeader('Vary', 'Accept-Encoding');
    response.writeHead(200, {
      'Content-Type': contentType,
      ...(compressed ? { 'Content-Encoding': 'gzip' } : { 'Content-Length': entry.info.size }),
    });
    if (request.method === 'HEAD') return response.end();
    const stream = createReadStream(entry.file);
    if (compressed) await pipeline(stream, createGzip(), response);
    else await pipeline(stream, response);
  } catch (error) {
    if (response.headersSent || response.destroyed) return response.destroy();
    if (['ENOENT', 'ENOTDIR', 'EACCES', 'EPERM', 'ELOOP'].includes(error.code)) return send(404, 'Not Found');
    console.error('Preview request failed:', error);
    send(500, 'Internal Server Error');
  }
});
server.on('error', (error) => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Static preview: http://127.0.0.1:${port}`));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
