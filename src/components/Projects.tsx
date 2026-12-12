import React from 'react';
import { ArrowRight, Code2, Image as ImageIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';

export const Projects: React.FC = () => {
  const { projectsSection } = portfolioData;

  return (
    <section id="projects" className="section section--surface" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill eyebrow-pill--dark">{projectsSection.eyebrow}</span>
          <StaggeredHeading id="projects-heading" as="h2" text={projectsSection.heading} />
          <p className="section-subtitle">{projectsSection.subtitle}</p>
        </div>

        <div className="projects-grid">
          {projectsSection.projects.map((project, index) => {
            const isLastOdd =
              projectsSection.projects.length % 2 === 1 &&
              index === projectsSection.projects.length - 1;

            return (
              <SectionReveal
                key={project.id}
                delay={index * 0.08}
                className={`project-card${isLastOdd ? ' project-card--wide' : ''}`}
              >
                <div
                  className={`project-card__preview${project.coverImage ? ' project-card__preview--media' : ''}`}
                  aria-label={
                    project.coverImage
                      ? `${project.title} preview`
                      : `${project.title} temporary preview`
                  }
                >
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={`${project.title} — ${project.subtitle} cover preview`}
                      className="project-card__img"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        height: '100%',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        background:
                          'radial-gradient(circle at top right, rgba(255,255,255,0.05), transparent 55%), #101010',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '10px',
                        }}
                      >
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '5px 10px',
                            borderRadius: '80px',
                            backgroundColor: '#181818',
                            border: '1px solid rgba(255,255,255,0.06)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: 'var(--text-tertiary)',
                          }}
                        >
                          <ImageIcon size={12} aria-hidden="true" />
                          {project.screenshotNote}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            color: 'var(--text-muted)',
                          }}
                        >
                          0{index + 1}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: isLastOdd ? 'repeat(3, minmax(0, 1fr))' : '1fr',
                          gap: '8px',
                        }}
                      >
                        {project.architectureSummary.map((layer) => (
                          <div
                            key={layer}
                            style={{
                              padding: '10px 12px',
                              borderRadius: '10px',
                              backgroundColor: '#161616',
                              border: '1px solid rgba(255,255,255,0.05)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              color: 'rgba(255,255,255,0.72)',
                            }}
                          >
                            {layer}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="project-card__body">
                  <div className="project-card__header">
                    <span className="project-card__meta">{project.subtitle}</span>
                    <h3>{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>
                  </div>

                  <ul className="project-card__features">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <div className="project-card__tags" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--outline btn--sm"
                    >
                      <Code2 size={14} aria-hidden="true" />
                      <RollingText label="Source Code" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <RollingText label="Live Website" />
                        <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
