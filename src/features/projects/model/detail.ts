import { projects } from "@/data/projects";

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextOf(slug: string) {
  return projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
}
