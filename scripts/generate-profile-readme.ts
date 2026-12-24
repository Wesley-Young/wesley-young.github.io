import profile, { type HobbyProject, type Profile, type TextSegment } from '../profile.ts';

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function renderTextSegments(segments: TextSegment[]): string {
  return segments
    .map((segment) => (typeof segment === 'string' ? segment : `[${segment.text}](${segment.url})`))
    .join('');
}

function escapeTableCell(value: string): string {
  return value.replaceAll('|', '\\|');
}

function renderHobbyProjectsTable(projects: HobbyProject[]): string {
  const header = '| Project | Language | My Role | Description | Status |';
  const separator = '| --- | --- | --- | --- | --- |';
  const rows = projects.map((project) => {
    const cells = [
      `[${escapeTableCell(project.name)}](${project.url})`,
      escapeTableCell(project.language),
      escapeTableCell(project.role),
      escapeTableCell(project.description),
      escapeTableCell(project.status),
    ];
    return `| ${cells.join(' | ')} |`;
  });

  return [header, separator, ...rows].join('\n');
}

export function renderProfileReadme(data: Profile): string {
  const workExperienceLines = data.workExperience.flatMap((item) => {
    const lines = [`- ${item.period}, ${renderTextSegments(item.summary)}`];
    if (item.roles) {
      for (const role of item.roles) {
        lines.push(`  - ${role.title}（${role.period}）`);
      }
    }
    return lines;
  });

  const academicProjectLines = data.academicProjects.map(
    (project) => `- [${project.name}](${project.url}) (${project.language}) - ${project.description}`,
  );

  const sections = [
    '<!-- This file is auto-generated from Wesley-Young/wesley-young.github.io. Do not edit directly. -->',
    `# ${data.greeting}`,
    data.bio,
    `要来看看我的 [Blog](${data.blogUrl}) 吗？`,
    `## Work Experience\n\n${workExperienceLines.join('\n')}`,
    `## Academic Projects\n\n${academicProjectLines.join('\n')}`,
    [
      '## Hobby Projects',
      '',
      '### Active',
      '',
      renderHobbyProjectsTable(data.hobbyProjects.active),
      '',
      '### Inactive',
      '',
      renderHobbyProjectsTable(data.hobbyProjects.inactive),
    ].join('\n'),
  ];

  return `${sections.join('\n\n')}\n`;
}

function parseOutputPath(argv: string[]): string | undefined {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--output' || arg === '-o') {
      const value = argv[i + 1];
      if (!value) {
        throw new Error(`Missing file path after ${arg}`);
      }
      return value;
    }
    if (arg.startsWith('--output=')) {
      return arg.slice('--output='.length);
    }
  }
  return undefined;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const markdown = renderProfileReadme(profile);
  const outputPath = parseOutputPath(process.argv.slice(2));

  if (outputPath) {
    const resolved = resolve(outputPath);
    mkdirSync(dirname(resolved), { recursive: true });
    writeFileSync(resolved, markdown, 'utf8');
  } else {
    process.stdout.write(markdown);
  }
}
