import { Compass, Dumbbell, Film, Gamepad2, GraduationCap, MapPin, Shield, Trophy } from 'lucide-react';
import { siteContent } from '../../data/content';
import { FadeIn } from '../layout/Motion';
import { Section } from '../layout/Section';
import { CodeGeassEffect } from '../ui/CodeGeassEffect';
import { HolographicCard } from '../ui/HolographicCard';
import { HunterXHunterEffect } from '../ui/HunterXHunterEffect';
import { JujutsuKaisenEffect } from '../ui/JujutsuKaisenEffect';
import { MediaFrame } from '../ui/MediaFrame';

export function AboutSection() {
  const { about, education } = siteContent;
  const { football, travel, anime, gaming, gym } = about;

  return (
    <Section id="about" index="06" label="Operator Profile" title="About Me">
      {/* Engineering Bio + Academic Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <HolographicCard className="h-full p-6 sm:p-7">
            <div className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Spoken Languages
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {about.spokenLanguages.map((lang) => (
                  <li
                    key={lang}
                    className="rounded border border-white/[0.08] bg-[#04060a]/75 px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          </HolographicCard>
        </FadeIn>

        <FadeIn delay={0.06} className="lg:col-span-5">
          <HolographicCard className="h-full p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex min-w-0 items-center gap-3.5">
                <MediaFrame
                  src={education.logo}
                  alt="University of Calgary Dinos logo"
                  aspectClass="aspect-square h-14 w-14 shrink-0"
                  fit="contain"
                  fallbackCode="UC"
                  fallbackLabel="UCalgary Dinos"
                  className="border-rose-500/30 bg-white/[0.06]"
                  imgClassName="!p-1.5"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-ink">
                    {education.degree}
                  </h3>
                  <p className="font-mono text-xs text-ink-secondary">
                    {education.school} · {education.year}
                  </p>
                </div>
              </div>
              <GraduationCap className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            </div>

            <div className="mt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Relevant Coursework
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {education.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.08] pt-4">
              {about.facts.map((fact) => (
                <div key={fact.label} className="py-2 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-ink sm:text-[13px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </HolographicCard>
        </FadeIn>
      </div>

      {/* Hobbies Intro Header + Quick Jump List */}
      <FadeIn delay={0.04} className="mt-14">
        <div className="rounded-xl border border-white/[0.08] bg-[rgba(9,13,21,0.9)] p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
            {about.hobbiesHeader}
          </h3>
          <ul className="mt-3.5 flex flex-wrap gap-2" aria-label="Hobbies">
            {about.hobbiesList.map((hobby, idx) => (
              <li key={hobby.href}>
                <a
                  href={hobby.href}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-white/10 bg-[#04060a]/85 px-3.5 py-1.5 font-mono text-xs text-accent transition hover:border-accent hover:bg-accent/10"
                >
                  <span className="text-ink-muted">0{idx + 1}.</span>
                  <span>{hobby.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      {/* Sub-Section 01 — Football */}
      <FadeIn delay={0.05} className="mt-10">
        <div id="hobby-football" className="mb-5 flex items-center gap-2.5">
          <Trophy className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            SUB_01 // PITCH TELEMETRY — FOOTBALL
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Real Madrid Club Card */}
          <HolographicCard className="p-5 sm:p-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <MediaFrame
                src={football.team.logo}
                alt="Real Madrid CF club crest"
                aspectClass="aspect-square h-20 w-20 sm:h-28 sm:w-28 md:h-24 md:w-24 lg:h-32 lg:w-32 shrink-0"
                fit="contain"
                fallbackCode="CLUB_01"
                fallbackLabel={football.team.name}
                className="bg-white/[0.04]"
              />
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 rounded border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  <span>FAVORITE CLUB</span>
                </div>
                <h4 className="mt-2 font-display text-lg font-bold text-ink sm:text-xl">
                  {football.team.name}
                </h4>
                <p className="mt-1 font-mono text-xs text-ink-secondary">
                  {football.team.tagline}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4">
              {football.team.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/[0.06] bg-[#04060a]/75 p-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </HolographicCard>

          {/* Cristiano Ronaldo Portrait Card */}
          <HolographicCard className="p-5 sm:p-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <MediaFrame
                src={football.player.portrait}
                alt="Cristiano Ronaldo portrait"
                aspectClass="aspect-square h-20 w-20 sm:h-28 sm:w-28 md:h-24 md:w-24 lg:h-32 lg:w-32 shrink-0"
                fit="cover"
                fallbackCode="PLAYER_CR7"
                fallbackLabel={football.player.name}
                imgClassName="object-top"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex rounded border border-emerald/25 bg-emerald/10 px-2 py-0.5 font-mono text-[10px] text-emerald">
                  FAVORITE PLAYER // CR7
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-ink sm:text-xl">
                  {football.player.name}
                </h4>
                <p className="mt-1 font-mono text-xs text-ink-secondary">
                  {football.player.role}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4">
              {football.player.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/[0.06] bg-[#04060a]/75 p-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </HolographicCard>
        </div>
      </FadeIn>

      {/* Sub-Section 02 — Traveling */}
      <FadeIn delay={0.07} className="mt-14">
        <div id="hobby-travel" className="mb-5 flex items-center gap-2.5">
          <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            SUB_02 // GEOGRAPHIC WAYPOINTS — TRAVELING
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {travel.map((place) => {
            const isNext = place.status === 'NEXT_DESTINATION';
            return (
              <HolographicCard
                key={place.country}
                className={`p-4 ${
                  isNext
                    ? 'border-amber-400/45 shadow-[0_0_28px_rgba(251,191,36,0.12)]'
                    : ''
                }`}
              >
                <MediaFrame
                  src={place.image}
                  alt={`${place.country} travel photo`}
                  aspectClass="aspect-[16/10]"
                  fallbackCode={place.status}
                  fallbackLabel={place.country}
                  imgClassName="group-hover:scale-105"
                />

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${
                          isNext
                            ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                            : 'border-emerald/30 bg-emerald/10 text-emerald'
                        }`}
                      >
                        {isNext && (
                          <span
                            className="h-1.5 w-1.5 animate-ping rounded-full bg-amber-300"
                            aria-hidden="true"
                          />
                        )}
                        <span>STATUS: {place.status}</span>
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-lg font-bold text-ink">
                      {place.country}
                    </h4>
                    <p className="mt-0.5 text-xs text-ink-secondary">{place.landmark}</p>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 border-t border-white/[0.06] pt-2.5 font-mono text-[11px] text-ink-muted">
                    <MapPin className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
                    <span>{place.coordinates}</span>
                  </p>
                </div>
              </HolographicCard>
            );
          })}
        </div>
      </FadeIn>

      {/* Sub-Section 03 — Anime */}
      <FadeIn delay={0.09} className="mt-14">
        <div id="hobby-anime" className="mb-5 flex items-center gap-2.5">
          <Film className="h-4 w-4 text-accent" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            SUB_03 // VISUAL ARCHIVE — ANIME
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {anime.map((item) => (
            <HolographicCard
              key={item.title}
              className="mx-auto w-full max-w-[380px] p-4 md:max-w-none"
            >
              {item.title === 'Code Geass' ? (
                <CodeGeassEffect />
              ) : item.title === 'Hunter x Hunter' ? (
                <HunterXHunterEffect />
              ) : item.title === 'Jujutsu Kaisen' ? (
                <JujutsuKaisenEffect />
              ) : (
                <MediaFrame
                  src={item.image}
                  alt={`${item.title} poster artwork`}
                  aspectClass="aspect-[3/4]"
                  fallbackCode={item.tag}
                  fallbackLabel={item.title}
                  imgClassName="group-hover:scale-105"
                />
              )}
              <div className="mt-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-accent">
                  <span>{item.tag}</span>
                  <span className="text-ink-muted">{item.year}</span>
                </div>
                <h4 className="mt-1.5 font-display text-lg font-bold text-ink">
                  {item.title}
                </h4>
                <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                  Studio: {item.studio}
                </p>
              </div>
            </HolographicCard>
          ))}
        </div>
      </FadeIn>

      {/* Sub-Section 04 — Video Games */}
      <FadeIn delay={0.11} className="mt-14">
        <div id="hobby-gaming" className="mb-5 flex items-center gap-2.5">
          <Gamepad2 className="h-4 w-4 text-rose-400" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-rose-300">
            SUB_04 // VIRTUAL ADVENTURES — VIDEO GAMES
          </h3>
        </div>

        <HolographicCard className="border-rose-500/40 p-5 shadow-[0_0_45px_rgba(244,63,94,0.16),0_0_55px_rgba(56,189,248,0.1)] hover:border-rose-400/70 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src={gaming.image}
                videoSources={gaming.videos}
                alt="Dota 2 Terrorblade Fractal Horns of Inner Abysm animation"
                aspectClass="aspect-video"
                fit="cover"
                fallbackCode="DOTA_2 // FAVORITE_GAME"
                fallbackLabel={`${gaming.game} — ${gaming.hero}`}
                backdropClassName="bg-[radial-gradient(circle_at_50%_55%,rgba(244,63,94,0.34),rgba(56,189,248,0.14)_48%,#050811_80%)]"
                className="border-rose-500/35 shadow-[0_0_30px_rgba(244,63,94,0.2)]"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 text-rose-300">
                  FAVORITE VIDEO GAME
                </span>
                <span className="rounded border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-accent">
                  MOBA // COMPETITIVE
                </span>
              </div>

              <h4 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {gaming.game}
              </h4>
              <p className="mt-1 font-mono text-xs text-rose-300 sm:text-sm">
                Favorite Hero: {gaming.hero} · {gaming.arcana}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-lg border border-white/[0.08] bg-[#04060a]/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                    Favorite Video Game
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                    {gaming.game}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#04060a]/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                    Main Hero
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-rose-300">
                    {gaming.hero}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-[#04060a]/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                    Abilities
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-accent">
                    {gaming.signature}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </HolographicCard>
      </FadeIn>

      {/* Sub-Section 05 — Gym */}
      <FadeIn delay={0.13} className="mt-14">
        <div id="hobby-gym" className="mb-5 flex scroll-mt-24 items-center gap-2.5">
          <Dumbbell className="h-4 w-4 text-emerald" aria-hidden="true" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
            SUB_05 // MUSCLE MECHANICS — GYM
          </h3>
        </div>

        <HolographicCard className="border-emerald/35 p-5 shadow-[0_0_40px_rgba(52,211,153,0.12)] hover:border-emerald/60 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <MediaFrame
                src={gym.image}
                alt="Tanvir at the gym"
                aspectClass="aspect-[3/4] mx-auto max-w-[300px] lg:max-w-none"
                fit="cover"
                fallbackCode="MUSCLE_MECHANICS // GYM"
                fallbackLabel="Gym"
                className="border-emerald/30 shadow-[0_0_24px_rgba(52,211,153,0.16)]"
                imgClassName="object-center"
              />
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded border border-emerald/40 bg-emerald/15 px-2.5 py-0.5 text-emerald">
                  MUSCLE MECHANICS // GYM
                </span>
              </div>

              <h4 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {gym.title}
              </h4>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {gym.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-white/[0.08] bg-[#04060a]/80 p-3.5"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-emerald">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </HolographicCard>
      </FadeIn>
    </Section>
  );
}
