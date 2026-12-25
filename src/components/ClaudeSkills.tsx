import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { cn } from '../lib/utils';

type ClaudeSkill = {
  name: string;
  label: string;
  tagline: string;
  description: string;
  highlights: string[];
  githubLink: string;
  directoryLink?: string;
  isWide?: boolean;
};

const claudeSkills: ClaudeSkill[] = [
  {
    name: 'Shipyard',
    label: 'Installs all three',
    tagline: 'One prompt. The whole product.',
    description:
      'Plans a product with you, then builds the server, web app, mobile app, marketing site, docs and deployment as one monorepo. It uses Express Backend for the API and Atelier for the design, and installs both for you.',
    highlights: ['Express 5', 'React 19', 'Expo', 'Next.js 16', 'Docker'],
    githubLink: 'https://github.com/manishdashsharma/shipyard',
    isWide: true,
  },
  {
    name: 'Express Backend',
    label: '15 skills',
    tagline: 'Node.js backends, built the same way every time.',
    description:
      'Teaches Claude Code my backend conventions: modules, auth with rotating refresh tokens, validation, caching, API docs and Docker, on MongoDB or PostgreSQL.',
    highlights: ['Express 5', 'MongoDB', 'PostgreSQL', 'Redis', 'Zod'],
    githubLink: 'https://github.com/manishdashsharma/express-backend-skills',
    directoryLink:
      'https://claude.ai/plugins/id/ce723bdb-04ae-4a1c-be4a-5ef5da7a9841%40anthropic-plugin-directory',
  },
  {
    name: 'Atelier',
    label: '53 skills',
    tagline: 'Websites that look made by hand, not made by AI.',
    description:
      'A curated set of design, motion, 3D and mobile skills from authors like Anthropic, GSAP and Emil Kowalski, tied together by a workflow I wrote that decides which one runs and when.',
    highlights: ['Tailwind', 'GSAP', 'Three.js', 'shadcn/ui', 'Expo'],
    githubLink: 'https://github.com/manishdashsharma/atelier',
  },
];

const ClaudeSkills: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="claude-skills" className="section-padding border-t-2 border-ink bg-secondary/60">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-mono font-bold text-coral tracking-widest uppercase mb-3">
              /03 — Open Source
            </p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">Claude Skills</h2>
          </div>
          <p className="max-w-md text-ink/70 leading-relaxed">
            Plugins I built for Claude Code, so it builds products the way I do. Free and open on
            GitHub.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {claudeSkills.map((skill, index) => (
            <div
              key={skill.name}
              className={cn(
                'min-w-0 opacity-0 transform translate-y-4 transition-all duration-500',
                inView && 'opacity-100 translate-y-0',
                skill.isWide && 'lg:col-span-2'
              )}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <article
                className={cn(
                  'brutal-card h-full p-6 md:p-8 flex flex-col gap-6',
                  skill.isWide && 'lg:flex-row lg:items-end lg:justify-between lg:gap-12'
                )}
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="font-display text-2xl md:text-3xl tracking-tight">
                      {skill.name}
                    </h3>
                    <span className="border-2 border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide">
                      {skill.label}
                    </span>
                  </div>
                  <p className="font-semibold mb-3">{skill.tagline}</p>
                  <p className="text-sm text-ink/70 leading-relaxed mb-5">{skill.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-[10px] font-mono font-semibold px-2 py-1 border-2 border-ink/70 text-ink/80"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto shrink-0 flex flex-wrap gap-3">
                  {skill.directoryLink && (
                    <a
                      href={skill.directoryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${skill.name} in the Claude Directory`}
                      className="inline-flex items-center gap-2 border-2 border-ink bg-ink text-paper px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition-colors duration-200 hover:bg-lime hover:text-ink"
                    >
                      Claude Directory
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <a
                    href={skill.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${skill.name} on GitHub`}
                    className="inline-flex items-center gap-2 border-2 border-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition-colors duration-200 hover:bg-lime"
                  >
                    View on GitHub
                    <Github size={14} />
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClaudeSkills;
