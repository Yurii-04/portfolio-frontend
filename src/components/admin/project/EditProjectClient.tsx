"use client";

import { FC, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { projectsApi } from "~/services/projects.api";
import ProjectForm from "~/components/admin/project/ProjectForm";
import { ProjectWithImages } from "~/types/project.types";
import { ProjectFormValues } from "~/schema/project.schema";
import { toast } from "sonner";

interface Props {
  project: ProjectWithImages;
}

const EditProjectClient: FC<Props> = ({ project }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const initialValues = useMemo<ProjectFormValues>(() => {
    return {
      title: project.title,
      description: project.description,
      aboutProject: project.aboutProject,
      technologies: project.technologies,
      features: project.features,
      role: project.role,
      date: project.date ? new Date(project.date).toISOString().split("T")[0] : "",
      liveUrl: project.liveUrl ?? undefined,
      githubUrl: project.githubUrl ?? undefined,
      images: project.images.map((img) => ({
        url: img.imageUrl,
        alt: img.alt,
      })),
      coverIndex: project.images.findIndex((img) => img.isCover) ?? 0,
    };
  }, [project]);

  const handleSubmit = async (values: ProjectFormValues) => {
    setIsLoading(true);
    const { error } = await projectsApi.updateProject(project.id, {
      ...values,
      githubUrl: values.githubUrl || undefined,
      liveUrl: values.liveUrl || undefined,
      date: new Date(values.date).toISOString()
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Project updated!");
      router.push("/admin");
      router.refresh();
    }
    setIsLoading(false);
  };

  return (
    <ProjectForm
      initialValues={initialValues}
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
};

export default EditProjectClient;