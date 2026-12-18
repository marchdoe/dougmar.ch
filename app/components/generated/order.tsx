import { experiments, featuredProject, selectedWork } from '../../content/projects'

export const ticketList = featuredProject
  ? [featuredProject, ...selectedWork, ...experiments]
  : [...selectedWork, ...experiments]
