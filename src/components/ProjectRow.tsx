import { ArrowUpRight, Plus } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectRowProps {
  project: Project;
  hasDetails?: boolean;
}

const ProjectRow = ({ project, hasDetails = false }: ProjectRowProps) => {
  const { id, name, color, lead, details, stack, link, feedback } = project;

  return (
    <article className="project-row group">
      <div className="project-toy" style={{ backgroundColor: color }}>
        <img src={`/island/${id}.webp`} alt="" width="240" height="240" loading="lazy" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-xl">{name}</h3>
        <p className="mt-1 text-[15px] font-semibold leading-snug">{lead}</p>
        <p className="mt-1 text-[13px] text-ink/70">{stack.slice(0, 4).join(', ')}</p>
        <div className="text-sm font-bold text-cobalt">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${name}`}
            className="row-action"
          >
            Visit
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </div>
        {hasDetails && (
          <details className="project-details">
            <summary className="row-action text-sm font-bold">
              More about it
              <Plus size={15} strokeWidth={3} className="transition-transform" />
            </summary>
            <div className="pt-1 pb-3 space-y-2.5 text-[15px]">
              <p>{details}</p>
              {feedback && <p className="font-semibold">Client feedback: "{feedback}"</p>}
              {stack.length > 4 && <p className="text-ink/70">Built with {stack.join(', ')}</p>}
            </div>
          </details>
        )}
      </div>
    </article>
  );
};

export default ProjectRow;
