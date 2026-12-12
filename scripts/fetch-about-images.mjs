import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '../public/images/about',
);

const HEADERS = {
  'User-Agent': 'tanvir-portfolio-asset-fetcher/1.0 (https://github.com/tanvirahamed2001/tanvir-portfolio)',
  Accept: 'application/json, image/*;q=0.8',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function downloadBinary(url, destPath) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`Download failed HTTP ${res.status} for ${url}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const buf = Buffer.from(arrayBuf);
  if (buf.length < 2048) {
    throw new Error(`Downloaded file too small (${buf.length} bytes) from ${url}`);
  }
  fs.writeFileSync(destPath, buf);
  console.log(`Saved ${path.basename(destPath)} (${(buf.length / 1024).toFixed(1)} KB) from ${url}`);
}

async function fetchWikipediaImage(slugs, destPath, preferThumbnail = false) {
  for (const slug of slugs) {
    try {
      const data = await fetchJson(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`,
      );
      const url = preferThumbnail
        ? data.thumbnail?.source || data.originalimage?.source
        : data.originalimage?.source || data.thumbnail?.source;
      if (!url) continue;
      // If Wikipedia thumbnail has a small width (e.g. 320px), bump to 960px for crisp cards
      const highResUrl = preferThumbnail
        ? url.replace(/\/\d+px-/, '/800px-')
        : url.replace(/\/\d+px-/, '/1200px-');
      try {
        await downloadBinary(highResUrl, destPath);
      } catch {
        await downloadBinary(url, destPath);
      }
      return;
    } catch (err) {
      console.warn(`Wikipedia lookup failed for ${slug}:`, err.message);
    }
  }
  throw new Error(`All Wikipedia slugs failed for ${path.basename(destPath)}`);
}

async function fetchJikanAnimePoster(malId, fallbackSlugs, destPath) {
  try {
    const json = await fetchJson(`https://api.jikan.moe/v4/anime/${malId}`);
    const url =
      json?.data?.images?.jpg?.large_image_url ||
      json?.data?.images?.jpg?.image_url ||
      json?.data?.images?.webp?.large_image_url;
    if (url) {
      await downloadBinary(url, destPath);
      return;
    }
  } catch (err) {
    console.warn(`Jikan failed for MAL ${malId}:`, err.message);
  }
  await fetchWikipediaImage(fallbackSlugs, destPath);
}

async function fetchTerrorbladeArcana(destPath) {
  const candidates = [];
  try {
    const market = await fetchJson(
      'https://steamcommunity.com/market/listings/570/Fractal%20Horns%20of%20Inner%20Abysm/render?count=1&currency=1',
    );
    const assets = market?.assets?.['570']?.['2'];
    if (assets) {
      const firstAsset = Object.values(assets)[0];
      const iconHash = firstAsset?.icon_url_large || firstAsset?.icon_url;
      if (iconHash) {
        candidates.push(`https://community.akamai.steamstatic.com/economy/image/${iconHash}/960fx640f`);
      }
    }
  } catch (err) {
    console.warn('Steam market JSON lookup failed:', err.message);
  }

  candidates.push(
    'https://cdn.akamai.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png',
    'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/terrorblade_metamorphosis.png',
  );

  for (const url of candidates) {
    try {
      await downloadBinary(url, destPath);
      return;
    } catch (err) {
      console.warn(`Terrorblade candidate failed (${url}):`, err.message);
    }
  }
  throw new Error('All Terrorblade image sources failed');
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const tasks = [
    ['real-madrid-logo.png', () => fetchWikipediaImage(['Real_Madrid_CF'], path.join(OUT_DIR, 'real-madrid-logo.png'), true)],
    ['cristiano-ronaldo.jpg', () => fetchWikipediaImage(['Cristiano_Ronaldo'], path.join(OUT_DIR, 'cristiano-ronaldo.jpg'))],
    ['india.jpg', () => fetchWikipediaImage(['Taj_Mahal'], path.join(OUT_DIR, 'india.jpg'))],
    ['usa.jpg', () => fetchWikipediaImage(['Manhattan', 'Golden_Gate_Bridge'], path.join(OUT_DIR, 'usa.jpg'))],
    ['canada.jpg', () => fetchWikipediaImage(['Moraine_Lake', 'Banff_National_Park'], path.join(OUT_DIR, 'canada.jpg'))],
    ['morocco.jpg', () => fetchWikipediaImage(['Chefchaouen', 'Marrakesh'], path.join(OUT_DIR, 'morocco.jpg'))],
    ['code-geass.jpg', () => fetchJikanAnimePoster(1575, ['Code_Geass'], path.join(OUT_DIR, 'code-geass.jpg'))],
    ['hunter-x-hunter.jpg', () => fetchJikanAnimePoster(11061, ['Hunter_×_Hunter', 'Hunter_x_Hunter'], path.join(OUT_DIR, 'hunter-x-hunter.jpg'))],
    ['jujutsu-kaisen.jpg', () => fetchJikanAnimePoster(40748, ['Jujutsu_Kaisen'], path.join(OUT_DIR, 'jujutsu-kaisen.jpg'))],
    ['terrorblade-arcana.jpg', () => fetchTerrorbladeArcana(path.join(OUT_DIR, 'terrorblade-arcana.jpg'))],
  ];

  for (const [name, fn] of tasks) {
    const dest = path.join(OUT_DIR, name);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 2048) {
      console.log(`Skipping existing ${name}`);
      continue;
    }
    await fn();
    await sleep(300);
  }

  console.log('All 10 images fetched successfully into', OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
