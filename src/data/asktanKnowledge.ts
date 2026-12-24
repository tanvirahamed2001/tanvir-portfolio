import { siteContent } from './content.js';
import type { SiteContent } from './content.js';

/**
 * Converts `siteContent` into a compact, grounded plain-text profile for AskTan.
 * Server-side and client-side stays in sync because everything is derived from `content.ts`.
 */
export function buildProfileText(content: SiteContent = siteContent): string {
  const sections: string[] = [];

  sections.push(
    [
      'IDENTITY & SUMMARY',
      `Name: ${content.hero.name}`,
      `Title: ${content.hero.title}`,
      `Headline: ${content.hero.headline}`,
      `Subheadline: ${content.hero.subheadline}`,
      `Location: ${content.hero.location} (${content.contact.locationBanner})`,
      `Summary: ${content.meta.description}`,
      ...content.about.paragraphs.map((p) => `- ${p}`),
      ...content.about.facts.map((f) => `${f.label}: ${f.value}`),
    ].join('\n'),
  );

  sections.push(
    ['SPOKEN LANGUAGES', content.about.spokenLanguages.join(', ')].join('\n'),
  );

  const experienceLines = content.experience.map((exp) => {
    const header = `- ${exp.role} at ${exp.company}${exp.location ? ` (${exp.location})` : ''} | ${exp.period}`;
    const storyLines: string[] = [];
    if (exp.story) {
      storyLines.push(`  The problem: ${exp.story.problem}`);
      storyLines.push(
        `  ${exp.story.result ? 'How Tanvir worked it out' : 'What Tanvir did'}: ${exp.story.approach}`,
      );
      if (exp.story.result) storyLines.push(`  What changed: ${exp.story.result}`);
      if (exp.story.skill) storyLines.push(`  What this shows: ${exp.story.skill}`);
    }
    const story = storyLines.length > 0 ? `\n${storyLines.join('\n')}` : '';
    const bullets = exp.bullets.map((b) => `  * ${b}`).join('\n');
    const tags = `  Tags: ${exp.tags.join(', ')}`;
    const links =
      exp.links && exp.links.length > 0
        ? `\n  Links: ${exp.links.map((l) => `${l.label}: ${l.url}`).join(' | ')}`
        : '';
    return `${header}${story}\n${bullets}\n${tags}${links}`;
  });
  sections.push(['EXPERIENCE', ...experienceLines].join('\n'));

  const projectLines = content.projects.map((proj) => {
    const header = `- ${proj.title}${proj.technicalTitle ? ` [${proj.technicalTitle}]` : ''} (${proj.meta})`;
    const status = proj.statusBadge ? `  Status: ${proj.statusBadge}` : '';
    const traction = proj.tractionPill ? `  Traction: ${proj.tractionPill}` : '';
    const hook = `  Overview: ${proj.hook}`;
    const storyLines: string[] = [];
    if (proj.story) {
      storyLines.push(`  The problem: ${proj.story.problem}`);
      storyLines.push(
        `  ${proj.story.result ? 'How Tanvir worked it out' : 'What Tanvir did'}: ${proj.story.approach}`,
      );
      if (proj.story.result) storyLines.push(`  What changed: ${proj.story.result}`);
      if (proj.story.skill) storyLines.push(`  What this shows: ${proj.story.skill}`);
    }
    const story = storyLines.join('\n');
    const bullets = proj.bullets.map((b) => `  * ${b}`).join('\n');
    const problems =
      proj.problemsSolved && proj.problemsSolved.length > 0
        ? `  Problems Solved & Roadmap:\n${proj.problemsSolved
            .map((p) => `  * ${p.title}: ${p.description}`)
            .join('\n')}`
        : '';
    const tags = `  Stack: ${proj.tags.join(', ')}`;
    const links =
      proj.links.length > 0
        ? `  Links: ${proj.links.map((l) => `${l.label}: ${l.url}`).join(' | ')}`
        : '';
    return [header, status, traction, hook, story, bullets, problems, tags, links]
      .filter(Boolean)
      .join('\n');
  });
  projectLines.push(`More projects on GitHub: ${content.moreOnGithub.url}`);
  sections.push(['PROJECTS', ...projectLines].join('\n'));

  const skillLines = content.skills.map(
    (group) => `- ${group.category}: ${group.items.join(', ')}`,
  );
  sections.push(['SKILLS', ...skillLines].join('\n'));

  const certLines =
    content.education.certifications.length > 0
      ? content.education.certifications.map(
          (c) =>
            `- ${c.name} (${c.issuer})${c.credentialUrl ? ` — ${c.credentialUrl}` : ''}`,
        )
      : ['Certifications: None listed yet.'];

  sections.push(
    [
      'EDUCATION',
      `${content.education.degree}, ${content.education.school} (${content.education.year})`,
      `Relevant Coursework: ${content.education.coursework.join(', ')}`,
      ...certLines,
    ].join('\n'),
  );

  sections.push(
    [
      'CONTACT',
      `Email: ${content.contact.email}`,
      `LinkedIn: ${content.contact.linkedinUrl}`,
      `GitHub: ${content.contact.githubUrl}`,
      `Availability: ${content.contact.subcopy} ${content.contact.locationBanner}.`,
    ].join('\n'),
  );

  sections.push(
    [
      'PERSONAL',
      'Outside work Tanvir enjoys football (Real Madrid), travel, anime, gaming and the gym.',
    ].join('\n'),
  );

  return sections.join('\n\n');
}

export const PROFILE_TEXT = buildProfileText(siteContent);
