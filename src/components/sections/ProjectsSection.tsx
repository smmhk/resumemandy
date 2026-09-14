import { projects } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";
import SlideGallery from "@/components/SlideGallery";
import MancouverGallery from "@/components/MancouverGallery";
import { Button } from "@/components/ui/button";


/**
 * ProjectsSection Component
 * Split layout displaying project work
 */
export default function ProjectsSection() {
  const primaryProjects = projects.filter((project) => !project.additional);
  const additionalProjects = projects.filter((project) => project.additional);

  return (
    <SplitSection title="Projects" id="projects">
      <div className="space-y-16 md:space-y-20">
        {primaryProjects.map((project, index) => (
          <div key={project.id}>
            {index > 0 && <hr className="border-t border-foreground/15 mb-16 md:mb-20" />}
            <div
              className={`
                space-y-3
                ${project.featured ? "p-6 md:p-8 -mx-6 md:-mx-8 border-y md:border border-foreground/20 bg-foreground/[0.02]" : ""}
              `}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-large leading-tight">
                  {project.name}
                </h3>
                {project.featured && (
                  <span className="text-tiny px-3 py-1 border border-foreground/15 whitespace-nowrap">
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
                  className="block mt-6 overflow-hidden border border-foreground/15"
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
                <div className="mt-8" aria-label="Omnichannel retail data pipeline">
                  <p className="text-tiny mb-4">Data flow</p>
                  <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-l border-t border-foreground/20">
                    {project.pipeline.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="relative min-h-20 flex items-center justify-center text-center text-tiny px-3 py-4 border-r border-b border-foreground/20"
                      >
                        {step}
                        {stepIndex < (project.pipeline?.length ?? 0) - 1 && (
                          <span aria-hidden="true" className="hidden lg:block absolute -right-2 z-10 bg-background px-1">→</span>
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
                    className="text-tiny px-3 py-1 border border-foreground/15"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mt-6">
                {project.liveUrls?.map((link) => (
                  <Button key={link.label} asChild variant="outline" className="rounded-none border-foreground/20 bg-transparent text-small font-normal">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  </Button>
                ))}
                {project.liveUrl && !project.liveUrls && (
                  <Button asChild variant="outline" className="rounded-none border-foreground/20 bg-transparent text-small font-normal">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Site</a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button asChild variant="outline" className="rounded-none border-foreground/20 bg-transparent text-small font-normal">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                  </Button>
                )}
              </div>

              {project.id === "proj-4" && <SlideGallery title={project.name} />}
              {project.id === "proj-5" && <MancouverGallery title={project.name} />}
            </div>

          </div>
        ))}

        {additionalProjects.length > 0 && (
          <div className="pt-4 border-t border-foreground/15">
            <h3 className="text-large mb-8">Additional Data Projects</h3>
            <div className="space-y-8">
              {additionalProjects.map((project) => (
                <article key={project.id} className="grid gap-3 md:grid-cols-[1.2fr_2fr] md:gap-8 border-b border-foreground/15 pb-8 last:border-b-0">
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
