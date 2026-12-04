import { projects } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";
import SlideGallery from "@/components/SlideGallery";
import MancouverGallery from "@/components/MancouverGallery";
import { Button } from "@/components/ui/button";


/**
 * ProjectsSection Component
 * Split layout displaying project work
 */
export default function ProjectsSection({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const primaryProjects = projects.filter((project) => !project.additional && Boolean(project.featured) === featuredOnly);
  const additionalProjects = featuredOnly ? [] : projects.filter((project) => project.additional);

  return (
    <SplitSection title={featuredOnly ? "Featured Project" : "Other Projects"} id={featuredOnly ? "projects" : "other-projects"}>
      <div className="space-y-16 md:space-y-20">
        {primaryProjects.map((project, index) => (
          <div key={project.id}>
            {index > 0 && <hr className="border-t border-border mb-16 md:mb-20" />}
            <div
              className={`
                space-y-3 min-w-0
              `}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-large leading-tight">
                  {project.name}
                </h3>
                {project.featured && (
                  <span className="text-tiny px-2.5 py-1 border border-border rounded-sm whitespace-nowrap">
                    Featured Project
                  </span>
                )}
              </div>

              {project.category && (
                <p className="text-small text-muted-foreground mt-1">
                  {project.category}
                </p>
              )}

              {project.imageUrl && (
                <a
                  href={project.liveUrls?.[0]?.url || project.liveUrl || project.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-6 overflow-hidden border border-border rounded-sm"
                >
                  <img
                    src={project.imageUrl}
                    alt={`${project.name} preview`}
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                  />
                </a>
              )}

              <p className="text-body leading-relaxed mt-6">
                {project.description}
              </p>

              {project.pipeline && (
                <div className="mt-8" aria-label="Implemented online analytics workflow">
                  <p className="text-tiny mb-4">Data flow</p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-l border-t border-border">
                    {project.pipeline.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="relative min-h-20 flex items-center justify-center text-center text-tiny px-3 py-4 border-r border-b border-border"
                      >
                        <span>{stepIndex + 1}. {step}</span>
                        {stepIndex < (project.pipeline?.length ?? 0) - 1 && (
                          <span aria-hidden="true" className="absolute -bottom-3 left-1/2 z-10 bg-background px-1 sm:bottom-auto sm:left-auto sm:-right-2"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {project.highlights && (
                <ul className="space-y-3 mt-8 pl-5 list-disc marker:text-foreground/50">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="text-body leading-relaxed pl-2">{highlight}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2 mt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-tiny px-2.5 py-1 border border-border rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-6">
                {project.portfolioUrl && (
                  <Button asChild className="rounded-sm text-small font-medium max-w-full h-auto min-h-10 whitespace-normal text-center bg-primary !text-primary-foreground hover:bg-primary/80 hover:!text-primary-foreground focus-visible:!text-primary-foreground focus-visible:ring-foreground">
                    <a href={project.portfolioUrl} target="_blank" rel="noopener noreferrer">View Project Portfolio</a>
                  </Button>
                )}
                {project.dashboardUrl && (
                  <Button asChild variant="outline" className="rounded-sm border-foreground bg-transparent text-foreground text-small font-medium hover:bg-foreground/5">
                    <a href={project.dashboardUrl} target="_blank" rel="noopener noreferrer">Live Dashboard</a>
                  </Button>
                )}
                {project.liveUrls?.map((link) => (
                  <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="self-center text-small font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground">{link.label}</a>
                ))}
                {project.liveUrl && !project.liveUrls && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="self-center text-small font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground">Live Site</a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="self-center text-small font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground">GitHub</a>
                )}
              </div>

              {project.id === "proj-4" && <SlideGallery title={project.name} />}
              {project.id === "proj-5" && <MancouverGallery title={project.name} />}

              {project.plannedVersion && (
                <section className="mt-8 space-y-3 border-t border-border pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-large leading-tight">{project.plannedVersion.name}</h4>
                    <span className="text-tiny px-2.5 py-1 border border-border rounded-sm">In Planning</span>
                  </div>
                  <p className="text-small text-muted-foreground">{project.plannedVersion.category}</p>
                  <p className="text-body leading-relaxed">{project.plannedVersion.description}</p>
                  <div>
                    <p className="text-small font-medium">Project focus</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.plannedVersion.focusAreas.map((focusArea) => (
                        <li key={focusArea} className="text-tiny px-2.5 py-1 border border-border rounded-sm">
                          {focusArea}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="flex flex-wrap gap-x-6 gap-y-2 text-small">
                    <div>
                      <dt className="text-muted-foreground">Project started</dt>
                      <dd>{project.plannedVersion.projectStarted}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Target release</dt>
                      <dd>{project.plannedVersion.targetRelease}</dd>
                    </div>
                  </dl>
                </section>
              )}
            </div>

          </div>
        ))}

        {additionalProjects.length > 0 && (
          <div className="pt-4 border-t border-border">
            <h3 className="text-large mb-8">Additional Data Projects</h3>
            <div className="space-y-8">
              {additionalProjects.map((project) => (
                <article key={project.id} className="grid gap-3 md:grid-cols-[1.2fr_2fr] md:gap-8 border-b border-border pb-8 last:border-b-0">
                  <div>
                    <h4 className="text-small font-semibold">{project.name}</h4>
                    <p className="text-tiny mt-2">{project.techStack.slice(0, 3).join(" · ")}</p>
                  </div>
                  <div>
                    <p className="text-small leading-relaxed">{project.description}</p>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-tiny inline-block mt-4 underline underline-offset-4">
                        GitHub
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </SplitSection>
  );
}
