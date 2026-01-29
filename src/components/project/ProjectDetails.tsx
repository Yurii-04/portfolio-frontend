import {ProjectWithImages} from "~/types/project.types";
import {FC} from "react";
import {CheckCircle2, Info} from "lucide-react";
import {Separator} from "~/components/ui/separator";
import {Card} from "~/components/ui/card";

interface ProjectDetailsProps {
  project: ProjectWithImages,
  className?: string
}

const ProjectDetails: FC<ProjectDetailsProps> = ({project, className = ''}) => {
  return (
    <section className={`space-y-8 ${className}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <Info className="h-5 w-5"/>
          <h2 className="text-xl font-semibold uppercase tracking-wide">About project</h2>
        </div>
        <p className="text-muted-foreground leading-7">
          {project.aboutProject}
        </p>
      </div>

      <Separator/>

      <Card className="bg-muted/30 p-6 rounded-xl border border-border/50">
        <h2 className="text-xl font-semibold mb- text-foreground">
          Features
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
          {project.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2.5 group">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5 transition-colors group-hover:text-primary/80"/>
              <span className="text-sm font-medium text-foreground/80 leading-snug">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
};

export default ProjectDetails;