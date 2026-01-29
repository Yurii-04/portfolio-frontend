import {projectsApi} from "~/services/projects.api";
import ProjectList from "~/components/shared/project/ProjectList";
import ErrorSection from "~/components/shared/ErrorSection";

const ProjectsSection = async () => {
  const {data, error} = await projectsApi.getProjects({
    params: {
      next: {
        revalidate: 60
      }
    }
  });

  if (error || !data) {
    return <ErrorSection message={error?.message} />
  }

  return (
    <section id='projects' className='container mx-auto px-3'>
      <div className="space-y-4 mb-12 lg:mb-16">
        <h2 className="text-3xl lg:text-5xl font-bold text-foreground">Projects</h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Here are some of the projects I've worked on. Each project demonstrates my approach to design and problem
          solving.
        </p>
      </div>

      <ProjectList initialData={data}/>
    </section>
  );
};

export default ProjectsSection;