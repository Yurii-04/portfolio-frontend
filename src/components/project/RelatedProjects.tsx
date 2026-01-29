import {projectsApi} from "~/services/projects.api";
import {FC} from "react";
import ErrorSection from "~/components/shared/ErrorSection";
import ProjectCard from "~/components/shared/project/ProjectCard";
import {Separator} from "~/components/ui/separator";

interface RelatedProjectsProps {
  currentProjectId: string;
}

const RelatedProjects: FC<RelatedProjectsProps> = async ({currentProjectId}) => {
  const {data: otherProjects, error} = await projectsApi.getRelated(currentProjectId)

  if (error || !otherProjects) {
    return <ErrorSection message={error?.message}/>
  }

  return (
    <section className='container mx-auto px-3 mt-12'>
      <Separator />
      <h2 className="text-2xl font-bold text-foreground mb-6 mt-10">Other projects</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {otherProjects.data.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            imageLoading='lazy'
            shouldShowLinks={false}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProjects;