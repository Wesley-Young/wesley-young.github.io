import type { Metadata } from 'next';
import { Fragment } from 'react';

import profile, { type HobbyProject, type TextSegment } from '../../profile';

export const metadata: Metadata = {
  title: "Young's Toy Box | 关于",
};

function renderSegments(segments: TextSegment[]) {
  return segments.map((segment) => {
    if (typeof segment === 'string') {
      return <Fragment key={`text:${segment}`}>{segment}</Fragment>;
    }
    return (
      <a key={segment.url} href={segment.url} target="_blank" rel="noopener noreferrer">
        {segment.text}
      </a>
    );
  });
}

function HobbyProjectList({ projects }: { projects: HobbyProject[] }) {
  return (
    <ul>
      {projects.map((project) => (
        <li key={project.url}>
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.name}
          </a>
          {' — '}
          {project.description}
          <ul>
            <li>
              <strong>Language:</strong> {project.language}
            </li>
            <li>
              <strong>Role:</strong> {project.role}
            </li>
            <li>
              <strong>Status:</strong> {project.status}
            </li>
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <div>
      <h1>关于</h1>
      <p>{profile.bio}</p>

      <div className="about-actions not-prose">
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="github-profile-btn">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span>GitHub</span>
          <svg
            className="github-profile-btn-arrow"
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 11 11 5" />
            <path d="M6 5h5v5" />
          </svg>
        </a>
      </div>

      <h2 id="work-experience">Work Experience</h2>
      <ul>
        {profile.workExperience.map((item) => (
          <li key={`${item.period}:${item.summary.map((s) => (typeof s === 'string' ? s : s.text)).join('')}`}>
            {item.period}, {renderSegments(item.summary)}
            {item.roles && item.roles.length > 0 && (
              <ul>
                {item.roles.map((role) => (
                  <li key={`${role.title}:${role.period}`}>
                    {role.title}（{role.period}）
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <h2 id="academic-projects">Academic Projects</h2>
      <ul>
        {profile.academicProjects.map((project) => (
          <li key={project.url}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.name}
            </a>{' '}
            ({project.language}) - {project.description}
          </li>
        ))}
      </ul>

      <h2 id="hobby-projects">Hobby Projects</h2>

      <h3 id="active">Active</h3>
      <HobbyProjectList projects={profile.hobbyProjects.active} />

      <h3 id="inactive">Inactive</h3>
      <HobbyProjectList projects={profile.hobbyProjects.inactive} />
    </div>
  );
}
