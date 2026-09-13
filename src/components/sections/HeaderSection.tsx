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
    <section className="flex items-center justify-center px-8 md:px-16 lg:px-24 pt-24 pb-20 md:pt-28 md:pb-24">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-large">{personalInfo.title}</p>
          <p className="text-tiny mt-3">{personalInfo.subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-right">
            <h1 className="text-display lg:text-[9rem] leading-none font-light lg:font-normal">{firstName}</h1>
          </div>

          <div className="flex justify-center">
            <img
              src={personalInfo.avatar}
              alt={personalInfo.name}
              className="w-full max-w-[20rem] md:max-w-[24rem] h-auto aspect-[3/4] object-cover rounded-t-[8rem]"
            />
          </div>

          <div className="text-center lg:text-left">
            <h1 className="text-display lg:text-[9rem] leading-none font-light lg:font-normal">{lastName}</h1>
          </div>
        </div>
        
        <div className="text-center mt-12 md:mt-16 space-y-3">
          <p className="text-large">5+ Years E-commerce Backend Experience</p>
          <p className="text-tiny">Data Engineering · API Integration · Omnichannel Retail Data</p>
          <p className="text-small pt-3">{currentYear}</p>
        </div>
      </div>
    </section>
  );
}
