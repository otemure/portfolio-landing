import { Project } from '@/lib/data';

const statusConfig = {
  live: { dot: 'bg-live', label: 'Live' },
  'in-progress': { dot: 'bg-progress', label: 'In progress' },
};

export default function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status];

  return (
    <div className="border border-line rounded-lg overflow-hidden bg-white flex flex-col h-full">
      <div className="bg-surface px-3 py-2 flex items-center gap-2 border-b border-line">
        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
        <span className="font-mono text-xs text-slate truncate">
          {project.filename}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-medium text-navy">{project.title}</h3>
        </div>
        <p className="text-[13px] text-slate leading-relaxed mb-3 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-slate bg-surface px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-line">
          <span className="text-xs text-slate">{status.label}</span>
          <div className="flex gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                className="text-xs font-medium text-navy hover:text-accent transition-colors"
              >
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="text-xs font-medium text-accent hover:underline"
              >
                Live &rarr;
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
