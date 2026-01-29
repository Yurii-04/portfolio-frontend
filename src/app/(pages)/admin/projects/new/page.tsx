"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { projectsApi } from "~/services/projects.api";
import ProjectForm from "~/components/admin/project/ProjectForm";
import { ProjectFormValues } from "~/schema/project.schema";
import { toast } from "sonner";

const CreateProjectPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (values: ProjectFormValues) => {
    setIsLoading(true);
    const { error } = await projectsApi.createProject(values);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Project created!");
      router.push("/admin");
      router.refresh();
    }
    setIsLoading(false);
  };

  return (
    <section className="container mx-auto py-10 px-3">
      <h1 className="text-3xl font-bold mb-10">New Project</h1>
      <ProjectForm onSubmit={handleSubmit} isLoading={isLoading} />
    </section>
  );
};

export default CreateProjectPage;