import {projectsApi} from "~/services/projects.api";
import ProjectList from "~/components/shared/project/ProjectList";
import {Button} from "~/components/ui/button";
import {Plus} from "lucide-react";
import Link from "next/link";
import ErrorSection from "~/components/shared/ErrorSection";

const ProjectsSection = async () => {
  const {data, error} = await projectsApi.getProjects();

  if (error || !data) {
    return <ErrorSection message={error.message} />
  }

  return (
    <section id='projects' className='container mx-auto px-3'>
      <div className="mb-10 space-y-6">
        <h2 className="text-3xl lg:text-5xl font-bold text-foreground">Projects</h2>
        <Button className='font-semibold' asChild>
          <Link href='/admin/projects/new' className='flex items-center gap-1'>
            <Plus/>
            Add new project
          </Link>
        </Button>
      </div>

      <ProjectList initialData={data} isAdmin imageLoading='eager'/>
    </section>
  );
};

export default ProjectsSection;