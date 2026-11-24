import { personalInfo } from "@/data/portfolio-data";

interface NavigationProps {
  scrolled?: boolean;
}

export default function Navigation(_props: NavigationProps) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border px-6 md:px-12"
      aria-label="Main navigation"
    >
      <div className="max-w-5xl mx-auto py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <span className="font-serif text-base sm:text-lg md:text-xl font-bold text-foreground">{personalInfo.name}</span>
            <span className="text-xs sm:text-sm text-muted-foreground leading-tight">{personalInfo.title}</span>
          </div>

          <div className="shrink-0 flex flex-col items-end sm:flex-row sm:items-center gap-1 sm:gap-6">
            {[
              { href: "#projects", label: "Featured Project" },
              { href: "#work", label: "Experience" },
              { href: "#contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-foreground whitespace-nowrap underline-offset-4 hover:underline transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
