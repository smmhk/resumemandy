import { personalInfo } from "@/data/portfolio-data";

/**
 * HeaderSection Component
 * Split name layout with centered image
 */
export default function HeaderSection() {
  const currentYear = new Date().getFullYear();
  const nameParts = personalInfo.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');
  
  return (
    <section className="flex items-center justify-center px-6 md:px-12 pt-32 pb-14 md:pt-36 md:pb-20">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-large">{personalInfo.title}</p>
          <p className="text-tiny mt-3">{personalInfo.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-center">
          <div className="text-center lg:text-right">
            <h1 className="text-display leading-none">{firstName}</h1>
          </div>

          <div className="flex justify-center">
            <img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="w-full max-w-[14rem] md:max-w-[16rem] h-auto aspect-[3/4] object-cover rounded-sm border border-border"
            />
          </div>

          <div className="text-center lg:text-left">
            <h1 className="text-display leading-none">{lastName}</h1>
          </div>
        </div>
        
        <div className="text-center mt-8 md:mt-10 space-y-2">
          <p className="text-large">5+ Years E-commerce Backend Experience</p>
          <p className="text-tiny">Data Engineering · API Integration · Omnichannel Retail Data</p>
          <p className="text-tiny pt-2 text-muted-foreground">{currentYear}</p>
        </div>
      </div>
    </section>
  );
}
