import {projectsApi} from "~/services/projects.api";
import EditProjectClient from "~/components/admin/project/EditProjectClient";
import ErrorSection from "~/components/shared/ErrorSection";
import {FC} from "react";

interface Props {
  params: Promise<{ id: string }>
}

const EditProjectPage: FC<Props> = async ({params}) => {
  const {id} = await params
  const {data, error} = await projectsApi.getProject(id);

  if (error || !data) {
    return <ErrorSection message={error?.message || "Project not found"}/>;
  }

  return (
    <section className="container mx-auto py-10 px-3">
      <h1 className="text-3xl font-bold mb-10">Edit: {data.title}</h1>
      <EditProjectClient project={data}/>
    </section>
  );
};

export default EditProjectPage;