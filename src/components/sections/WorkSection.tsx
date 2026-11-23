import { experience } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";
import { format } from "date-fns";

/**
 * WorkSection Component
 * Split layout with all roles listed
 */
export default function WorkSection() {
  return (
    <SplitSection title="Experience" id="work">
      <div className="space-y-16 md:space-y-20">
        {experience.map((job, index) => {
          const formatMonth = (date: string) => format(new Date(`${date}-01T12:00:00`), "MMM yyyy");
          const startDate = formatMonth(job.startDate);
          const endDate = job.endDate ? formatMonth(job.endDate) : "Present";
          
          return (
            <div key={job.id}>
              {index > 0 && <hr className="border-t border-foreground/15 mb-16 md:mb-20" />}
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-large leading-tight">
                  {job.role} at {job.company}
                </h3>
                  {job.emphasis === "primary" && <span className="text-tiny border border-foreground/20 px-3 py-1">Core technical experience</span>}
                </div>
                <p className="text-small">{job.location} · {startDate} – {endDate}</p>
                <p className="text-body leading-relaxed mt-6">
                  {job.description}
                </p>
                <ul className="space-y-3 mt-6 pl-5 list-disc marker:text-foreground/50">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="text-body leading-relaxed pl-2">{highlight}</li>
                  ))}
                </ul>
                {job.bridge && (
                  <p className="text-small mt-6 pt-5 border-t border-foreground/15 font-semibold">{job.bridge}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </SplitSection>
  );
}
