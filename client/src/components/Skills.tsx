import { useInView } from "@/hooks/useInView";
import { portfolioData, Skill } from "@/data/portfolio";
import { Code2, Server, Database, Wrench } from "lucide-react";

const categoryConfig: Record<string, { icon: typeof Code2; color: string; label: string }> = {
  frontend: { icon: Code2, color: "neon-cyan", label: "Frontend" },
  backend: { icon: Server, color: "neon-magenta", label: "Backend" },
  database: { icon: Database, color: "neon-purple", label: "Database" },
  tools: { icon: Wrench, color: "neon-green", label: "Tools" },
  other: { icon: Code2, color: "neon-pink", label: "Other" },
};

function SkillBar({ skill, delay, inView }: { skill: Skill; delay: number; inView: boolean }) {
  const config = categoryConfig[skill.category];
  
  return (
    <div
      className={`space-y-2 transition-all duration-500 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}>
          {skill.name}
        </span>
        <span className="text-xs text-muted-foreground font-mono">{skill.proficiency}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            config.color === "neon-cyan" ? "bg-neon-cyan shadow-[0_0_10px_hsl(var(--neon-cyan)/0.5)]" :
            config.color === "neon-magenta" ? "bg-neon-magenta shadow-[0_0_10px_hsl(var(--neon-magenta)/0.5)]" :
            config.color === "neon-purple" ? "bg-neon-purple shadow-[0_0_10px_hsl(var(--neon-purple)/0.5)]" :
            config.color === "neon-green" ? "bg-neon-green shadow-[0_0_10px_hsl(var(--neon-green)/0.5)]" :
            "bg-neon-pink shadow-[0_0_10px_hsl(var(--neon-pink)/0.5)]"
          }`}
          style={{
            width: inView ? `${skill.proficiency}%` : "0%",
            transitionDelay: `${delay + 200}ms`,
          }}
        />
      </div>
    </div>
  );
}

function SkillCategory({
  category,
  skills,
  inView,
  baseDelay,
}: {
  category: string;
  skills: Skill[];
  inView: boolean;
  baseDelay: number;
}) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <div
      className={`p-6 rounded-md bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-500 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${baseDelay}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
          config.color === "neon-cyan" ? "bg-neon-cyan/10" :
          config.color === "neon-magenta" ? "bg-neon-magenta/10" :
          config.color === "neon-purple" ? "bg-neon-purple/10" :
          config.color === "neon-green" ? "bg-neon-green/10" :
          "bg-neon-pink/10"
        }`}>
          <Icon className={`w-5 h-5 ${
            config.color === "neon-cyan" ? "text-neon-cyan" :
            config.color === "neon-magenta" ? "text-neon-magenta" :
            config.color === "neon-purple" ? "text-neon-purple" :
            config.color === "neon-green" ? "text-neon-green" :
            "text-neon-pink"
          }`} />
        </div>
        <h3 className="text-lg font-semibold text-foreground">{config.label}</h3>
      </div>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <SkillBar
            key={skill.name}
            skill={skill}
            delay={baseDelay + 100 + index * 100}
            inView={inView}
          />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  const groupedSkills = portfolioData.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categories = Object.keys(groupedSkills);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      data-testid="section-skills"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(var(--neon-cyan)/0.08)_0%,_transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto mb-6 rounded-full" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <SkillCategory
              key={category}
              category={category}
              skills={groupedSkills[category]}
              inView={inView}
              baseDelay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
