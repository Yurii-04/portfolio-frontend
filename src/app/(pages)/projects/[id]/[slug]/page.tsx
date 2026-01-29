import {projectsApi} from "~/services/projects.api";
import {FC} from "react";
import ErrorSection from "~/components/shared/ErrorSection";
import {notFound, redirect} from "next/navigation";
import HeroSection from "~/components/project/HeroSection";
import PhotoCollage from "~/components/project/PhotoCollage";
import ProjectDetails from "~/components/project/ProjectDetails";
import RelatedProjects from "~/components/project/RelatedProjects";
import TechnologiesSection from "~/components/project/TechnologiesSection";

export async function generateStaticParams() {
  const projects = await projectsApi.getAllProjects();

  return projects?.data?.map((project) => ({
    id: project.id,
    slug: project.slug,
  })) || [];
}

interface Props {
  params: Promise<{ slug: string, id: string }>
}

const Page: FC<Props> = async ({params}) => {
  const {slug, id} = await params
  const {data: project, error} = await projectsApi.getProject(id)

  if (error) return <ErrorSection message={error?.message}/>
  if (!project) notFound();
  if (slug !== project.slug) redirect(`/projects/${project.numericId}/${project.slug}`);

  return (
    <div>
      <HeroSection project={project}/>
      <div className='container mx-auto px-4 mt-8'>
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 xl:gap-12 items-start">
          <PhotoCollage images={project.images} fallbackAlt={project.title}/>
          <ProjectDetails project={project}/>
        </div>
      </div>
      <TechnologiesSection project={project} />
      <RelatedProjects currentProjectId={project.id} />
    </div>
  );
};

export default Page;