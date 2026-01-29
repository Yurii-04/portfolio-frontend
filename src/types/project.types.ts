export interface ProjectWithImages extends Project {
  images: ProjectImage[]
}

export type Project = {
  id: string,
  numericId: string,
  slug: string,
  title: string,
  description: string,
  technologies: string[],
  liveUrl?: string,
  githubUrl?: string,
  features: string[],
  aboutProject: string,
  role: string,
  date: string,
  createdAt: string
  updatedAt: string
}

export type ProjectImage = {
  id: string
  imageUrl: string
  alt: string
  isCover: boolean
  createdAt: string
  projectId: string
}
