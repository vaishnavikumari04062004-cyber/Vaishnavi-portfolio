import { useInView } from "@/hooks/useInView";
import { portfolioData, Education as EducationType } from "@/data/portfolio";
import { GraduationCap, Calendar } from "lucide-react";

function EducationCard({
  education,
  index,
  inView,
  isLast,
}: {
  education: EducationType;
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  return (
    <div className="relative flex gap-6">
      <div className="flex flex-col items-center">
        <div
          className={`w-12 h-12 rounded-md bg-gradient-neon flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.3)] transition-all duration-500 ${
            inView ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
          style={{ transitionDelay: `${index * 150}ms` }}
        >
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        {!isLast && (
          <div
            className={`w-0.5 flex-1 mt-4 bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-magenta transition-all duration-700 ${
              inView ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: `${index * 150 + 100}ms` }}
          />
        )}
      </div>

      <div
        className={`flex-1 pb-12 transition-all duration-700 ${
          inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
        }`}
        style={{ transitionDelay: `${index * 150 + 50}ms` }}
        data-testid={`card-education-${education.id}`}
      >
        <div className="p-6 rounded-md bg-card/50 backdrop-blur-sm border border-border/50 hover:border-neon-cyan/30 transition-colors">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-mono font-semibold">
              {education.level}
            </span>
            {education.year && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {education.year}
              </span>
            )}
          </div>

          <h3
            className="text-lg font-semibold text-foreground mb-1"
            data-testid={`text-edu-degree-${education.id}`}
          >
            {education.degree}
          </h3>
          
          <p
            className="text-sm text-neon-magenta mb-2"
            data-testid={`text-edu-school-${education.id}`}
          >
            {education.school}
          </p>

          {education.description && (
            <p className="text-sm text-muted-foreground">
              {education.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function Education() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="education"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      data-testid="section-education"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_hsl(var(--neon-cyan)/0.08)_0%,_transparent_50%)]" />
      
      <div className="max-w-4xl mx-auto relative">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto mb-6 rounded-full" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            My academic journey and qualifications
          </p>
        </div>

        <div className="relative">
          {portfolioData.education.map((edu, index) => (
            <EducationCard
              key={edu.id}
              education={edu}
              index={index}
              inView={inView}
              isLast={index === portfolioData.education.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
