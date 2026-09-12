import { projects } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";
import SlideGallery from "@/components/SlideGallery";
import MancouverGallery from "@/components/MancouverGallery";


/**
 * ProjectsSection Component
 * Split layout displaying project work
 */
export default function ProjectsSection() {
  return (
    <SplitSection title="Projects" id="projects">
      <div className="space-y-16 md:space-y-20">
        {projects.map((project, index) => (
          <div key={project.id}>
            {index > 0 && <hr className="border-t border-foreground/15 mb-16 md:mb-20" />}
            <div
              className={`
                space-y-3
                ${project.featured ? "p-6 md:p-8 -mx-6 md:-mx-8 border border-foreground/15 bg-foreground/[0.02]" : ""}
              `}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-large leading-tight">
                  {project.name}
                </h3>
                {project.featured && (
                  <span className="text-tiny px-3 py-1 border border-foreground/15 whitespace-nowrap">
                    Featured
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
                  href={project.liveUrl || project.imageUrl}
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
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-small px-4 py-2 border border-foreground/15 hover:bg-foreground hover:text-background transition-colors"
                  >
                    Live Site
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-small px-4 py-2 border border-foreground/15 hover:bg-foreground hover:text-background transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>

              {project.id === "proj-4" && <SlideGallery title={project.name} />}
              {project.id === "proj-5" && <MancouverGallery title={project.name} />}
            </div>

          </div>
        ))}
      </div>
    </SplitSection>
  );
}
