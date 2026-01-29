"use client";

import {FC, useState} from "react";
import {ProjectWithImages} from "~/types/project.types";
import {PaginatedResponse} from "~/types/common.types";
import {projectsApi} from "~/services/projects.api";
import {Button} from "~/components/ui/button";
import {Loader2, Trash2Icon} from "lucide-react";
import ProjectCard from "~/components/shared/project/ProjectCard";
import {useRouter} from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle
} from "~/components/ui/alert-dialog";

interface ProjectListProps {
  initialData: PaginatedResponse<ProjectWithImages>;
  isAdmin?: boolean;
  imageLoading?: 'eager' | 'lazy'
}

const ProjectList: FC<ProjectListProps> = ({initialData, isAdmin, imageLoading = 'lazy'}) => {
  const router = useRouter()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [projectsData, setProjectsData] = useState<PaginatedResponse<ProjectWithImages>>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const {data: projects, meta} = projectsData

  const handleLoadMore = async () => {
    const nextPage = meta.page + 1;
    setIsLoading(true);

    const {data, error} = await projectsApi.getProjects({page: nextPage, take: meta.take});

    if (data) {
      setProjectsData(prev => ({
        ...data,
        data: [...prev.data, ...data.data],
        meta: data.meta
      }));
    } else if (error) {
      console.error(error);
    }

    setIsLoading(false);
  };

  const hasNextPage = meta.page < meta.pageCount;

  const onEditProject = (projectId: string) => {
    router.push(`/admin/projects/${projectId}/edit`)
  }

  const onDeleteProject = (projectId: string) => {
    setDeleteId(projectId)
  }

  const confirmDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)

    const {error} = await projectsApi.deleteProject(deleteId)

    if (!error) {
      setProjectsData(prev => ({
        ...prev,
        data: prev.data.filter(p => p.id !== deleteId)
      }))
    }

    setIsDeleting(false)
    setDeleteId(null)
  }

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
        {projects.map(project => (
          <ProjectCard
            imageLoading={imageLoading}
            key={project.id}
            project={project}
            isAdmin={isAdmin}
            onEdit={onEditProject}
            onDelete={onDeleteProject}
          />
        ))}
      </div>

      {hasNextPage && (
        <div className="mt-12 flex justify-center">
          <Button
            onClick={handleLoadMore}
            disabled={isLoading}
            variant="outline"
            className="min-w-[140px]"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2"/> : null}
            Load More
          </Button>
        </div>
      )}

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent size='sm'>
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this project.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel variant='outline' disabled={isDeleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              disabled={isDeleting}
              variant='destructive'
              onClick={confirmDelete}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ProjectList;
