import {Badge} from "~/components/ui/badge";
import {Separator} from "~/components/ui/separator";
import {ExternalLink, Github} from "lucide-react";
import {Card} from "~/components/ui/card";
import {FC} from "react";
import {ProjectWithImages} from "~/types/project.types";
import TooltipLinkButton from "~/components/shared/TooltipLinkButton";

interface TechnologiesSectionProps {
  project: ProjectWithImages;
}

const TechnologiesSection: FC<TechnologiesSectionProps> = ({project}) => {
  return (
    <section className='container mx-auto px-4 mt-8'>
      <Card className="p-6 space-y-2 lg:max-w-xl">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant='secondary' className="font-mono text-xs font-semibold">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <Separator/>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">Details</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Year</dt>
              <div className="flex-1 border-b border-dotted border-muted mx-2"></div>
              <dd className="text-foreground">{new Date(project.date).getFullYear()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Role</dt>
              <div className="flex-1 border-b border-dotted border-muted mx-2"></div>
              <dd className="text-foreground">{project.role}</dd>
            </div>
          </dl>
        </div>

        <Separator/>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Links</h3>
          <div className="flex flex-col md:flex-row gap-2">
            <TooltipLinkButton
              className='w-full md:w-fit'
              href={project.liveUrl}
              label='Live Demo'
              icon={<ExternalLink className="h-4 w-4"/>}
              tooltipText='The link is unavailable for this project'
            />
            <TooltipLinkButton
              className='w-full md:w-fit'
              href={project.githubUrl}
              label='Source Code'
              icon={ <Github className="h-4 w-4"/>}
              tooltipText='Source code is private or unavailable'
            />
          </div>
        </div>
      </Card>
    </section>
  );
};

export default TechnologiesSection;