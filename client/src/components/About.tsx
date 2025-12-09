import { useInView } from "@/hooks/useInView";
import { portfolioData } from "@/data/portfolio";
import { MapPin, Mail, Phone } from "lucide-react";

export function About() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      data-testid="section-about"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--neon-purple)/0.1)_0%,_transparent_50%)]" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon mx-auto mb-12 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="w-64 h-64 mx-auto md:mx-0 rounded-md overflow-hidden border-2 border-neon-cyan/30 shadow-[0_0_30px_-5px_hsl(var(--neon-cyan)/0.3)]">
                <div className="w-full h-full bg-gradient-to-br from-neon-purple/20 via-neon-cyan/20 to-neon-magenta/20 flex items-center justify-center">
                  <div className="text-6xl font-display font-bold bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
                    {portfolioData.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-neon-magenta/20 rounded-md -z-10" />
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-700 delay-300 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-bio">
              {portfolioData.bio}
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 rounded-md bg-neon-cyan/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-neon-cyan" />
                </div>
                <span className="text-sm" data-testid="text-location">{portfolioData.address}</span>
              </div>
              
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 rounded-md bg-neon-magenta/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-neon-magenta" />
                </div>
                <a 
                  href={`mailto:${portfolioData.email}`}
                  className="text-sm hover:text-neon-magenta transition-colors"
                  data-testid="link-email"
                >
                  {portfolioData.email}
                </a>
              </div>
              
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-10 h-10 rounded-md bg-neon-purple/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-neon-purple" />
                </div>
                <a 
                  href={`tel:${portfolioData.phone}`}
                  className="text-sm hover:text-neon-purple transition-colors"
                  data-testid="link-phone"
                >
                  +91 {portfolioData.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
