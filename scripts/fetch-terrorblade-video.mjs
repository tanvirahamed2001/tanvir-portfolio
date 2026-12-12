import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '../public/videos',
);

const HEADERS = {
  'User-Agent': 'tanvir-portfolio-asset-fetcher/1.0',
};

async function headSize(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', headers: HEADERS, redirect: 'follow' });
    if (!res.ok) return null;
    const len = Number(res.headers.get('content-length') || 0);
    return { ok: true, size: len };
  } catch {
    return null;
  }
}

async function downloadFile(urls, destPath, maxBytes = 12 * 1024 * 1024) {
  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 20480) {
        console.warn(`Skipped ${url} — too small (${buf.length} bytes)`);
        continue;
      }
      if (buf.length > maxBytes) {
        console.warn(`Skipped ${url} — exceeds max size (${(buf.length / 1048576).toFixed(2)} MB)`);
        continue;
      }
      fs.writeFileSync(destPath, buf);
      console.log(`Saved ${path.basename(destPath)} (${(buf.length / 1024).toFixed(1)} KB) from ${url}`);
      return true;
    } catch (err) {
      console.warn(`Failed ${url}:`, err.message);
    }
  }
  return false;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const webmOk = await downloadFile(
    [
      'https://cdn.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/terrorblade.webm',
      'https://cdn.akamai.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/terrorblade.webm',
    ],
    path.join(OUT_DIR, 'terrorblade-arcana.webm'),
  );

  const movMeta = await headSize(
    'https://cdn.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/terrorblade.mov',
  );
  let movOk = false;
  if (movMeta && movMeta.size > 0 && movMeta.size <= 5 * 1024 * 1024) {
    movOk = await downloadFile(
      [
        'https://cdn.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/terrorblade.mov',
        'https://cdn.akamai.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders/terrorblade.mov',
      ],
      path.join(OUT_DIR, 'terrorblade-arcana.mov'),
      5 * 1024 * 1024,
    );
  } else {
    console.log('Skipping .mov (size:', movMeta?.size ?? 'unknown', ')');
  }

  const mp4Ok = await downloadFile(
    [
      'https://cdn.steamstatic.com/apps/dota2/videos/dota_react/abilities/terrorblade/terrorblade_metamorphosis.mp4',
      'https://cdn.akamai.steamstatic.com/apps/dota2/videos/dota_react/abilities/terrorblade/terrorblade_metamorphosis.mp4',
    ],
    path.join(OUT_DIR, 'terrorblade-arcana.mp4'),
  );

  console.log(JSON.stringify({ webmOk, movOk, mp4Ok }));
  if (!webmOk && !mp4Ok) {
    throw new Error('Failed to download Terrorblade video assets.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
