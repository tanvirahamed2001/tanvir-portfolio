import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Flame, FolderGit2, GitCommitHorizontal } from 'lucide-react';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

interface ContributionDay {
  date: string;
  formattedDate: string;
  count: number;
  level: number;
}

interface CodingStatsData {
  updatedAt: string;
  username: string;
  totalContributions: number;
  publicRepos: number;
  languagesCount: number;
  currentStreak: number;
  months: string[];
  languages: LanguageStat[];
  contributionWeeks: ContributionDay[][];
}

const HEAT_LEVEL_CLASSES = [
  'bg-[#161b22] border-[#21262d]',
  'bg-[#0e4429] border-[#0e4429]',
  'bg-[#006d32] border-[#006d32]',
  'bg-[#26a641] border-[#26a641] shadow-[0_0_6px_rgba(38,166,65,0.35)]',
  'bg-[#39d353] border-[#39d353] shadow-[0_0_10px_rgba(57,211,83,0.7)]',
] as const;

export function CodingStats() {
  const [stats, setStats] = useState<CodingStatsData | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/data/coding-stats.json')
      .then((res) => {
        if (!res.ok) throw new Error('Stats not found');
        return res.json() as Promise<CodingStatsData>;
      })
      .then((data) => {
        if (active) setStats(data);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (failed || !stats) {
    return null;
  }

  const syncedDate = new Date(stats.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Section id="telemetry" index="04" label="Live GitHub Activity" title="Coding Telemetry">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: 4 Stat Cards + Language Breakdown */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <FadeIn>
            <div className="grid grid-cols-2 gap-4">
              <HolographicCard className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Contributions
                  </span>
                  <span className="rounded-lg bg-emerald/10 p-1.5 text-emerald">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums text-ink">
                  {stats.totalContributions}
                </p>
                <span className="mt-1 font-mono text-[11px] text-emerald">Last 12 months</span>
              </HolographicCard>

              <HolographicCard className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Public Repos
                  </span>
                  <span className="rounded-lg bg-accent/10 p-1.5 text-accent">
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums text-ink">
                  {stats.publicRepos}
                </p>
                <span className="mt-1 font-mono text-[11px] text-accent">@{stats.username}</span>
              </HolographicCard>

              <HolographicCard className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Active Streak
                  </span>
                  <span className="rounded-lg bg-amber-400/10 p-1.5 text-amber-400">
                    <GitCommitHorizontal className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums text-ink">
                  {stats.currentStreak}
                  <span className="ml-1 font-mono text-xs font-normal text-ink-secondary">days</span>
                </p>
                <span className="mt-1 font-mono text-[11px] text-amber-400">Current streak</span>
              </HolographicCard>

              <HolographicCard className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Languages
                  </span>
                  <span className="rounded-lg bg-indigo-400/10 p-1.5 text-indigo-300">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-display text-3xl font-bold tabular-nums text-ink">
                  {stats.languagesCount}
                </p>
                <span className="mt-1 font-mono text-[11px] text-indigo-300">Across public code</span>
              </HolographicCard>
            </div>
          </FadeIn>

          <FadeIn delay={0.06}>
            <HolographicCard className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-ink">Language Breakdown</h3>
                <span className="font-mono text-[11px] text-ink-muted">By repo bytes</span>
              </div>

              <div className="mb-5 flex h-3 w-full gap-0.5 overflow-hidden rounded-full border border-white/10 bg-[#04060a] p-0.5">
                {stats.languages.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.percentage}%`}
                    style={{
                      width: `${Math.max(lang.percentage, 2)}%`,
                      backgroundColor: lang.color,
                    }}
                    className="h-full rounded-sm opacity-90 transition-opacity hover:opacity-100"
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {stats.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-md border border-white/[0.06] bg-[#04060a]/60 px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="truncate font-mono text-xs text-ink">{lang.name}</span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-ink-secondary">
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </HolographicCard>
          </FadeIn>
        </div>

        {/* Right: 52-Week Contribution Heatmap */}
        <FadeIn delay={0.08} className="lg:col-span-7">
          <HolographicCard className="h-full justify-between p-6">
            <div>
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                    {stats.totalContributions} contributions in the last year
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">
                    {hoveredDay
                      ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.formattedDate}`
                      : `Synced ${syncedDate} · Hover any day for count`}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                  <span>Less</span>
                  {HEAT_LEVEL_CLASSES.map((cls, idx) => (
                    <span key={idx} className={`h-3 w-3 rounded-[3px] border ${cls}`} />
                  ))}
                  <span>More</span>
                </div>
              </div>

              <div className="no-scrollbar overflow-x-auto pb-2">
                <div className="min-w-[600px]">
                  <div className="mb-2 flex justify-between pl-8 pr-1 font-mono text-[10px] text-ink-muted">
                    {stats.months.map((month, idx) => (
                      <span key={`${month}-${idx}`}>{month}</span>
                    ))}
                  </div>

                  <div className="flex gap-1.5">
                    <div className="flex flex-col justify-between py-0.5 pr-1 font-mono text-[10px] text-ink-muted">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div className="flex flex-1 gap-[3px]">
                      {stats.contributionWeeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-1 flex-col gap-[3px]">
                          {week.map((day) => (
                            <button
                              key={day.date}
                              type="button"
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              aria-label={`${day.count} contributions on ${day.formattedDate}`}
                              className={`aspect-square w-full rounded-[2px] border transition-transform duration-100 hover:scale-125 ${
                                HEAT_LEVEL_CLASSES[day.level] ?? HEAT_LEVEL_CLASSES[0]
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-xs text-ink-muted">
              <span>Automated via GitHub Actions</span>
              <a
                href={`https://github.com/${stats.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent transition hover:underline"
              >
                <span>github.com/{stats.username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </HolographicCard>
        </FadeIn>
      </div>
    </Section>
  );
}
