import { projects } from '@/lib/data';
import CaseStudy from '@/components/CaseStudy';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  return {
    title: project ? `${project.name} — Case Study | EnG Shiine` : 'Case Study | EnG Shiine',
    description: project?.solution,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
