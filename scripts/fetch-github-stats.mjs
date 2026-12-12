import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const USERNAME = 'tanvirahamed2001';
const OUT_FILE = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  '../public/data/coding-stats.json',
);

const QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
      totalCount
      nodes {
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
      }
    }
  }
}
`;

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchViaHttps(token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'tanvir-portfolio-stats-sync',
    },
    body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL HTTP ${res.status}: ${await res.text()}`);
  }
  const payload = await res.json();
  if (payload.errors) {
    throw new Error(`GitHub GraphQL errors: ${JSON.stringify(payload.errors)}`);
  }
  return payload;
}

function fetchViaGhCli() {
  const ghBin = fs.existsSync('/opt/homebrew/bin/gh') ? '/opt/homebrew/bin/gh' : 'gh';
  const raw = execFileSync(
    ghBin,
    ['api', 'graphql', '-f', `query=${QUERY}`, '-f', `login=${USERNAME}`],
    { encoding: 'utf8' },
  );
  return JSON.parse(raw);
}

function computeStreaks(days) {
  let currentStreak = 0;
  // Walk backwards from most recent day (allow today == 0 if streak ended yesterday)
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak++;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }
  return currentStreak;
}

function formatMonthHeaders(weeks) {
  const months = [];
  let lastMonth = '';
  for (const week of weeks) {
    const firstDay = week[0];
    if (!firstDay) continue;
    const label = new Date(`${firstDay.date}T00:00:00Z`).toLocaleDateString('en-US', {
      month: 'short',
      timeZone: 'UTC',
    });
    if (label !== lastMonth) {
      months.push(label);
      lastMonth = label;
    }
  }
  return months;
}

async function main() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_STATS_TOKEN;
  const payload = token ? await fetchViaHttps(token) : fetchViaGhCli();

  const user = payload?.data?.user;
  if (!user) {
    throw new Error(`User ${USERNAME} not found in GitHub GraphQL response.`);
  }

  const calendar = user.contributionsCollection.contributionCalendar;
  const contributionWeeks = calendar.weeks.slice(-52).map((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      formattedDate: new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }),
      count: day.contributionCount,
      level: LEVEL_MAP[day.contributionLevel] ?? 0,
    })),
  );

  const flatDays = contributionWeeks.flat();
  const currentStreak = computeStreaks(flatDays);
  const months = formatMonthHeaders(contributionWeeks);

  const langTotals = new Map();
  for (const repo of user.repositories.nodes) {
    for (const edge of repo.languages.edges) {
      const name = edge.node.name;
      const color = edge.node.color || '#38bdf8';
      const prev = langTotals.get(name) || { name, size: 0, color };
      prev.size += edge.size;
      langTotals.set(name, prev);
    }
  }

  const sortedLangs = [...langTotals.values()].sort((a, b) => b.size - a.size);
  const totalBytes = sortedLangs.reduce((acc, item) => acc + item.size, 0) || 1;
  const topLanguages = sortedLangs.slice(0, 6).map((item) => ({
    name: item.name,
    percentage: Number(((item.size / totalBytes) * 100).toFixed(1)),
    color: item.color,
  }));

  const stats = {
    updatedAt: new Date().toISOString(),
    username: USERNAME,
    totalContributions: calendar.totalContributions,
    publicRepos: user.repositories.totalCount,
    languagesCount: sortedLangs.length,
    currentStreak,
    months,
    languages: topLanguages,
    contributionWeeks,
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, `${JSON.stringify(stats, null, 2)}\n`);
  console.log(
    `Synced GitHub stats for ${USERNAME}: ${stats.totalContributions} contributions, ${stats.publicRepos} public repos, ${stats.languagesCount} languages.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
