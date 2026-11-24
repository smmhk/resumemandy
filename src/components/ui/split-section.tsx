import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SplitSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * SplitSection Component
 * Section title on the left, content on the right
 */
export default function SplitSection({ 
  title,
  children, 
  className,
  id 
}: SplitSectionProps) {
  return (
    <section 
      id={id}
      className={cn(
        "flex items-center px-6 md:px-12 py-14 md:py-20",
        className
      )}
    >
      <div className="w-full max-w-5xl mx-auto border-t border-border pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-[1fr_2.6fr] gap-8 md:gap-16 items-start min-w-0">
        <div className="md:text-left flex items-start md:sticky md:top-28">
          <h2 className="text-section">{title}</h2>
        </div>
        <div className="min-w-0">
          {children}
        </div>
      </div>
    </section>
  );
}
