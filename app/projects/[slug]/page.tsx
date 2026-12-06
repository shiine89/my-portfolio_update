import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudy from '@/components/CaseStudy';
import { projects } from '@/lib/data';
import { projectDetails } from '@/lib/projectDetails';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  const details = projectDetails[params.slug];
  if (!project || !details) return { title: 'Case Study' };
  const title = `${project.name} — Case Study`;
  const description = details.solution.en;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, images: [{ url: project.image, alt: project.name }] },
    twitter: { card: 'summary_large_image', title, description, images: [project.image] },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  const details = projectDetails[params.slug];
  if (!project || !details) notFound();
  return <CaseStudy project={project} details={details} />;
}
