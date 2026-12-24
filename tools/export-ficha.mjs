import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(project, 'src/ficha');
const source = new URL('https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site/');
const extensions = /\.(?:js|css|json|svg|png|jpe?g|webp|gif|woff2?|ttf|ico|html)$/i;
const textExtensions = /\.(?:js|css|json|html)$/i;
const queue = [new URL('index.html', source)];
const visited = new Set();
const manifest = [];

function enqueue(raw, parent) {
  if (!raw || raw.startsWith('data:') || raw.includes('${')) return;
  let url;
  try { url = new URL(raw, parent); } catch { return; }
  if (url.origin !== source.origin || !extensions.test(url.pathname)) return;
  url.search = '';
  url.hash = '';
  if (!visited.has(url.href) && !queue.some(item => item.href === url.href)) queue.push(url);
}

for (const url of queue) {
  if (visited.size >= 100) throw new Error('O exportador atingiu 100 arquivos. Confira as dependências antes de continuar.');
  visited.add(url.href);
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Não foi possível exportar ${url.pathname}: HTTP ${response.status}.`);
  const path = resolve(output, '.' + url.pathname);
  if (!path.startsWith(output + '\\') && !path.startsWith(output + '/')) throw new Error('Caminho fora da pasta da ficha.');
  let content = Buffer.from(await response.arrayBuffer());
  if (textExtensions.test(url.pathname)) {
    let text = content.toString('utf8');
    if (/\.html$/i.test(url.pathname)) {
      text = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, tag => /__CF\$cv\$params|challenge-platform/.test(tag) ? '' : tag);
    }
    for (const match of text.matchAll(/(?:from\s*|import\s*\(|import\s*)['"]([^'"\r\n]+)['"]/g)) enqueue(match[1], url);
    for (const match of text.matchAll(/(?:src|href)\s*=\s*["']?([^\s"'<>]+)/g)) enqueue(match[1], url);
    for (const match of text.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g)) enqueue(match[1], url);
    for (const match of text.matchAll(/fetch\(\s*['"]([^'"\r\n]+)['"]/g)) enqueue(match[1], url);
    for (const match of text.matchAll(/['"]([^'"\r\n<>]{1,180}\.(?:js|css|svg|woff2?|ttf|png|webp|jpe?g))['"]/g)) enqueue(match[1], url);
    content = Buffer.from(text);
  }
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
  manifest.push({ file: url.pathname.slice(1), bytes: content.length, source: url.href });
}

await mkdir(resolve(project, 'audit'), { recursive: true });
await writeFile(resolve(project, 'audit/ficha-export.json'), JSON.stringify({ source: source.href, exportedAt: new Date().toISOString(), files: manifest }, null, 2));
console.log(`Ficha exportada com ${manifest.length} arquivos. Os endpoints /api permanecem no serviço de dados atual.`);
