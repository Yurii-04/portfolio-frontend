import Image from "next/image";
import {Button} from "~/components/ui/button";
import {ExternalLink, Github, MoreHorizontal, Pencil, Trash2} from "lucide-react";
import {Card} from "~/components/ui/card";
import {FC} from "react";
import {ProjectWithImages} from "~/types/project.types";
import Link from "next/link";
import TooltipLinkButton from "~/components/shared/TooltipLinkButton";

interface ProjectCardProps {
  project: ProjectWithImages
  imageLoading: 'eager' | 'lazy'
  shouldShowLinks?: boolean
  isAdmin?: boolean;
  onEdit?: (projectId: string) => void;
  onDelete?: (projectId: string) => void;
}

const ProjectCard: FC<ProjectCardProps> = (
  {
    project,
    imageLoading = 'lazy',
    isAdmin = false,
    shouldShowLinks = true,
    onEdit,
    onDelete
  }
) => {
  const MAX_TECHS = 3

  return (
    <Card className="overflow-hidden group hover:border-primary/50 transition-all py-0">
      <Link href={`/projects/${project.id}/${project.slug}`}>
        <div className="aspect-video overflow-hidden bg-muted">
          <Image
            loading={imageLoading}
            width={1280}
            height={720}
            src={project.images.find(img => img.isCover)?.imageUrl || '/placeholder.jpg'}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-300"
          />
        </div>
      </Link>
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-foreground">
          <Link href={`/projects/${project.id}/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, MAX_TECHS).map(tech => (
            <span
              key={tech}
              className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded font-mono"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > MAX_TECHS && (
            <span
              className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded font-mono flex items-center"
              title={project.technologies.slice(MAX_TECHS).join(', ')}
            >
              <MoreHorizontal size={14}/>
            </span>
          )}
        </div>

        {shouldShowLinks && (
          <div className="flex gap-3 pt-2">
            <TooltipLinkButton
              href={project.liveUrl}
              label='Live'
              icon={<ExternalLink className="h-4 w-4"/>}
              tooltipText='The link is unavailable for this project'
            />
            <TooltipLinkButton
              href={project.githubUrl}
              label='Code'
              icon={ <Github className="h-4 w-4"/>}
              tooltipText='Source code is private or unavailable'
            />
          </div>
        )}

        {isAdmin && (
          <div className="flex gap-3 pt-2 border-t border-muted">
            <Button
              size="sm"
              variant="secondary"
              className="flex items-center gap-2"
              onClick={() => onEdit?.(project.id)}
            >
              <Pencil className="h-4 w-4"/>
              Edit
            </Button>

            <Button
              size="sm"
              variant="destructive"
              className="flex items-center gap-2"
              onClick={() => onDelete?.(project.id)}
            >
              <Trash2 className="h-4 w-4"/>
              Delete
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProjectCard;