import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { HolographicCard } from '../ui/HolographicCard';

interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

interface CodingStatsData {
  updatedAt: string;
  username: string;
  languages: LanguageStat[];
}

export function CodingStats() {
  const [stats, setStats] = useState<CodingStatsData | null>(null);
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
    <Section id="github" index="05" label="Open Source" title="GitHub & Languages">
      <div className="mx-auto max-w-[1140px]">
        <FadeIn>
          <HolographicCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  Language Breakdown
                </h3>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Proportional distribution by repository bytes
                </p>
              </div>

              <a
                href={`https://github.com/${stats.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-[#04060a]/85 px-3.5 py-1.5 font-mono text-xs text-accent transition hover:border-accent/55 hover:bg-accent/10"
              >
                <span>github.com/{stats.username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="my-6 flex h-3.5 w-full gap-0.5 overflow-hidden rounded-full border border-white/10 bg-[#04060a] p-0.5">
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

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stats.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-lg border border-white/[0.07] bg-[#04060a]/75 px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="truncate font-mono text-xs font-medium text-ink">
                        {lang.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-ink-secondary">
                      {lang.percentage}%
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full opacity-80"
                      style={{
                        width: `${Math.min(100, Math.max(lang.percentage, 3))}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-xs text-ink-muted">
              <span>Synced {syncedDate} · Automated via GitHub Actions</span>
            </div>
          </HolographicCard>
        </FadeIn>
      </div>
    </Section>
  );
}
