import {ApiResult, PaginatedResponse, PaginateParams} from "~/types/common.types";
import {ProjectWithImages, Project} from "~/types/project.types";
import {safeFetch} from "~/lib/api";
import {api, safeAxios} from "~/lib/axios-client";
import {ProjectFormValues} from "~/schema/project.schema";

interface GetProjectsParams extends PaginateParams {
  params?: RequestInit
}

class ProjectsApi {
  async getProjects({page = 1, take = 6, params}: GetProjectsParams = {}) {
    return safeFetch<PaginatedResponse<ProjectWithImages>>(() =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects?page=${page}&take=${take}`, params)
    );
  }

  async getAllProjects() {
    return safeFetch<Pick<Project, 'slug' | 'id'>[]>(() =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects/all`)
    )
  }

  async getProject(projectId: string) {
    return safeFetch<ProjectWithImages>(() =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}`)
    )
  }

  async deleteProject(projectId: string): Promise<ApiResult<void>> {
    return safeAxios<void>(() => api.delete(`/projects/${projectId}`));
  }

  async getRelated(projectId: string, take = 4) {
    return safeFetch<PaginatedResponse<ProjectWithImages>>(() =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/related?take=${take}`)
    )
  }

  async createProject(payload: ProjectFormValues) {
    return safeAxios(() => api.post(`/projects`, payload))
  }

  async updateProject(projectId: string, payload: ProjectFormValues) {
    return safeAxios(() => api.patch(`/projects/${projectId}`, payload))
  }
}

export const projectsApi = new ProjectsApi();