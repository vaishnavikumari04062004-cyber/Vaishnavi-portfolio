import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";

const socialLinks = [
  { icon: Github, href: portfolioData.socials.github, label: "GitHub" },
  { icon: Linkedin, href: portfolioData.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: portfolioData.socials.twitter, label: "Twitter" },
];

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.getElementById(href.slice(1));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative py-12 px-4 border-t border-border/50 bg-card/30 backdrop-blur-sm"
      data-testid="footer"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(var(--neon-purple)/0.05)_0%,_transparent_70%)]" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#hero");
              }}
              className="inline-block font-display font-bold text-2xl"
              data-testid="footer-logo"
            >
              <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
                {portfolioData.name.split(" ")[0]}
              </span>
            </a>
            <p className="text-sm text-muted-foreground max-w-xs">
              {portfolioData.tagline}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                  data-testid={`footer-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all"
                  aria-label={social.label}
                  data-testid={`footer-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            {currentYear} {portfolioData.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" /> using React & Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
