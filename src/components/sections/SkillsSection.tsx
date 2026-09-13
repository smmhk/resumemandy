import { skillGroups } from "@/data/portfolio-data";
import SplitSection from "@/components/ui/split-section";

/**
 * SkillsSection Component
 * Grid display of skills using sticky split layout
 */
export default function SkillsSection() {
  return (
    <SplitSection title="Skills" id="skills">
      <div className="space-y-12 md:space-y-14">
        {skillGroups.map((group) => (
          <div key={group.category} className="space-y-5">
            <h3 className="text-large">{group.category}</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {group.skills.map((skill) => (
                <div
                  key={skill}
                  className="text-small min-h-16 flex items-center py-3 px-4 border border-foreground/15 hover:border-foreground/30 transition-colors"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SplitSection>
  );
}
