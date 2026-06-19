import { projects } from '@/lib/data';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
      <p className="font-mono text-xs text-accent mb-3 tracking-wide">
        // projects
      </p>
      <h2 className="text-2xl font-medium text-navy mb-8 tracking-tight">
        Open tabs
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.filename} project={project} />
        ))}
      </div>
    </section>
  );
}
