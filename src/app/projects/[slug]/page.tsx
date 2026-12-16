import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectBySlug } from "@/features/projects/model/detail";
import ProjectArticle from "@/features/projects/ui/ProjectArticle";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  const description = `${p.tagline}. ${p.period}, ${p.role}`;
  const images = p.images.map((img) => ({ url: img.src, alt: img.caption }));
  return { title: p.short, description, openGraph: { title: `${p.short}, 고세훈`, description, images } };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  return (
    <main id="main">
      <ProjectArticle project={project} />
    </main>
  );
}
