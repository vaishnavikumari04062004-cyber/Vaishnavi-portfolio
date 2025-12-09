import { useInView } from "@/hooks/useInView";
import { portfolioData, Project } from "@/data/portfolio";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Folder } from "lucide-react";

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const isEven = index % 2 === 0;

  return (
    <Card
      className={`group relative overflow-visible bg-card/50 backdrop-blur-sm border-border/50 p-6 transition-all duration-500 hover:border-neon-cyan/30 ${
        inView
          ? "opacity-100 translate-y-0"
          : isEven
          ? "opacity-0 -translate-x-10"
          : "opacity-0 translate-x-10"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
      data-testid={`card-project-${project.id}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-12 h-12 rounded-md bg-gradient-neon flex items-center justify-center shrink-0">
            <Folder className="w-6 h-6 text-white" />
          </div>
          
          <div className="flex gap-2">
            {project.github && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-muted-foreground hover:text-neon-cyan"
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View on GitHub"
                  data-testid={`link-github-${project.id}`}
                >
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            )}
            {project.link && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-muted-foreground hover:text-neon-magenta"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View live demo"
                  data-testid={`link-demo-${project.id}`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
        </div>

        <h3
          className="text-xl font-semibold text-foreground mb-3 group-hover:text-neon-cyan transition-colors"
          data-testid={`text-project-title-${project.id}`}
        >
          {project.title}
        </h3>

        <p
          className="text-muted-foreground text-sm leading-relaxed mb-4"
          data-testid={`text-project-summary-${project.id}`}
        >
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-muted/50 text-muted-foreground text-xs font-mono border-0"
              data-testid={`badge-tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
            >
              {tech}
            </Badge>
          ))}
        </div>

        {project.featured && (
          <div className="absolute -top-2 -right-2">
            <Badge className="bg-gradient-neon text-white text-xs font-semibold shadow-lg shadow-neon-purple/25 border-0">
              Featured
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      data-testid="section-projects"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--neon-magenta)/0.08)_0%,_transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto mb-6 rounded-full" />
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            A selection of projects that showcase my skills and passion for building
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
