import React from "react";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="py-24 px-8 bg-surface-container-low" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">Projects</h2>
          <p className="text-on-surface-variant">Selected projects showcasing my work in AI, data science, and web development.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-2xl bg-surface-container-high border border-outline-variant/10 overflow-hidden hover:translate-y-[-8px] transition-all duration-300 reveal-staggered"
              style={{ "--delay": `${index * 0.1}s` } as React.CSSProperties}
            >
              <div className="p-8 flex flex-col flex-grow">

                <h3 className="text-xl font-bold font-headline mb-4 text-primary">
                  {project.title}
                </h3>

                <p className="text-on-surface-variant text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-surface-container-highest rounded text-[10px] font-bold uppercase text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 bg-primary hover:bg-primary-container text-on-primary text-center rounded font-bold text-xs transition-colors">
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 border border-outline-variant/40 text-on-surface text-center rounded font-bold text-xs hover:bg-white/5 transition-colors">
                      GitHub
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}