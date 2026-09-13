import { education } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";

export default function EducationSection() {
  const educationItems = education.filter((item) => item.credentialType === "Education");
  const certifications = education.filter((item) => item.credentialType === "Certification");

  return (
    <SplitSection title="Education" id="education">
      <div className="space-y-16 md:space-y-20">
        {educationItems.map((edu, index) => (
          <div key={edu.id}>
            {index > 0 && <hr className="border-t border-foreground/15 mb-16 md:mb-20" />}
            <div className="space-y-3">
              <p className="text-large leading-tight">
                {edu.degree}
              </p>
              <p className="text-small">{edu.institution} — {edu.location}</p>
              <p className="text-small">{edu.startYear}–{edu.endYear}</p>
              {edu.details && (
                <p className="text-body mt-4">{edu.details}</p>
              )}
            </div>
          </div>
        ))}
        {certifications.length > 0 && (
          <div className="pt-4 border-t border-foreground/15 space-y-8">
            <h3 className="text-large">Certification</h3>
            {certifications.map((credential) => (
              <div key={credential.id} className="space-y-3">
                <p className="text-large leading-tight">{credential.field} {credential.degree}</p>
                <p className="text-small">{credential.institution} — {credential.location}</p>
                <p className="text-small">{credential.startYear}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </SplitSection>
  );
}