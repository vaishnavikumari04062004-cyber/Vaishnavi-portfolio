import { useInView } from "@/hooks/useInView";
import { portfolioData, Experience as ExperienceType } from "@/data/portfolio";
import { Briefcase, MapPin, Calendar } from "lucide-react";

function ExperienceCard({
  experience,
  index,
  inView,
  isLast,
}: {
  experience: ExperienceType;
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-8">
      <div
        className={`${
          isLeft ? "md:text-right md:order-1" : "md:order-3"
        } ${!isLeft ? "md:col-start-3" : ""}`}
      >
        <div
          className={`p-6 rounded-md bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-700 hover:border-neon-purple/30 ${
            inView
              ? "opacity-100 translate-x-0"
              : isLeft
              ? "opacity-0 -translate-x-10"
              : "opacity-0 translate-x-10"
          }`}
          style={{ transitionDelay: `${index * 200}ms` }}
          data-testid={`card-experience-${experience.id}`}
        >
          <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:justify-end" : ""}`}>
            <div className="w-10 h-10 rounded-md bg-neon-purple/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-neon-purple" />
            </div>
            <div className={isLeft ? "md:order-first" : ""}>
              <h3 className="font-semibold text-foreground" data-testid={`text-exp-title-${experience.id}`}>
                {experience.title}
              </h3>
              <p className="text-sm text-neon-cyan">{experience.company}</p>
            </div>
          </div>

          <div className={`flex flex-wrap gap-4 text-xs text-muted-foreground mb-4 ${isLeft ? "md:justify-end" : ""}`}>
            {experience.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {experience.location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {experience.startDate} - {experience.current ? "Present" : experience.endDate}
            </span>
          </div>

          <ul className={`space-y-2 ${isLeft ? "md:text-right" : ""}`}>
            {experience.description.map((item, i) => (
              <li
                key={i}
                className="text-sm text-muted-foreground flex gap-2"
                style={{ direction: isLeft ? "rtl" : "ltr" }}
              >
                <span className="text-neon-magenta shrink-0" style={{ direction: "ltr" }}>
                  {isLeft ? "\u2022" : "\u2022"}
                </span>
                <span style={{ direction: "ltr" }}>{item}</span>
              </li>
            ))}
          </ul>

          {experience.current && (
            <div className={`mt-4 ${isLeft ? "md:text-right" : ""}`}>
              <span className="inline-flex items-center gap-1 text-xs text-neon-green">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-glow-pulse" />
                Currently Working
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="hidden md:flex flex-col items-center order-2">
        <div
          className={`w-4 h-4 rounded-full bg-gradient-neon shadow-[0_0_15px_hsl(var(--neon-purple)/0.5)] transition-all duration-500 ${
            inView ? "scale-100" : "scale-0"
          }`}
          style={{ transitionDelay: `${index * 200 + 100}ms` }}
        />
        {!isLast && (
          <div
            className={`w-0.5 flex-1 bg-gradient-to-b from-neon-purple via-neon-cyan to-neon-magenta transition-all duration-700 ${
              inView ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: `${index * 200 + 200}ms` }}
          />
        )}
      </div>

      <div className={`hidden md:block ${isLeft ? "order-3" : "order-1"}`} />
    </div>
  );
}

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      data-testid="section-experience"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_hsl(var(--neon-purple)/0.08)_0%,_transparent_50%)]" />
      
      <div className="max-w-5xl mx-auto relative">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto mb-6 rounded-full" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            My professional journey and the roles that shaped my career
          </p>
        </div>

        <div className="space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={index}
              inView={inView}
              isLast={index === portfolioData.experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
