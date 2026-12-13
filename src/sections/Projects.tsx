import { useState } from 'react';
import { projectsData, type Project } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/6 bg-[#08090C] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        data-gsap="parallax"
        data-speed="45"
        className="pointer-events-none absolute top-40 left-[-10%] h-96 w-96 rounded-full bg-[#007FFF]/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Projects · Professional Showcase"
          title="MY WORK. MY ANALYSIS. MY IMPACT."
          subtitle="Transforming financial knowledge into practical business insights through research, analysis, and real-world decision-making."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={(proj) => setSelectedProject(proj)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
