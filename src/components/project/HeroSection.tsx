import {FC} from "react";
import {ProjectWithImages} from "~/types/project.types";
import {Calendar, ExternalLink, Github, User} from "lucide-react";
import {Button} from "~/components/ui/button";

interface HeroSectionProps {
  project: ProjectWithImages
}

const HeroSection: FC<HeroSectionProps> = ({project}) => {
  return (
    <section className='container mx-auto px-3 mt-5'>
      <div className='flex gap-7 text-sm text-muted-foreground'>
        <div className='flex items-center gap-2'>
          <Calendar size={17}/> {new Date(project.createdAt).getFullYear()}
        </div>
        <div className='flex items-center gap-2'>
          <User size={17}/> FullStack
        </div>
      </div>

      <div className='mt-8'>
        <h1 className="text-4xl lg:text-6xl font-bold text-foreground text-balance">
          {project.title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mt-3.5">
        <Button asChild className="gap-2" size='sm'>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            Live
          </a>
        </Button>
        <Button variant="outline" asChild className="gap-2 bg-transparent" size='sm'>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;