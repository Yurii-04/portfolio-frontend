import {ArrowDown, Github, Linkedin, Mail} from "lucide-react";
import {Button} from "~/components/ui/button";

const HeroSection = () => {
  return (
    <section className='mt-10 container mx-auto px-3'>
      <div className='space-y-3'>
        <div>
          <p className="text-primary text-sm lg:text-base font-mono mb-4">Hello, my name is</p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground text-balance mb-2">
            Yurii Shpak
          </h1>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-muted-foreground text-balance">
            Full-Stack developer
          </h2>
        </div>

        <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          I build modern web applications with a focus on performance, scalability, and great user experience.
          I specialize in React, Next.js, React Native, Node.js, and TypeScript.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="group" asChild>
            <a href="#projects" className="flex items-center gap-2">
              View projects
              <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform"/>
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">Contact me</a>
          </Button>
        </div>

        <div className="flex gap-4 pt-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-6 w-6"/>
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-6 w-6"/>
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:your@email.com" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail className="h-6 w-6"/>
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;