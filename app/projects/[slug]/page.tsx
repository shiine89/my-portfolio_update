import { notFound } from 'next/navigation';
import CaseStudy from '@/components/CaseStudy';
import { projects } from '@/lib/data';
import { projectDetails } from '@/lib/projectDetails';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  const details = projectDetails[params.slug];
  return {
    title: project ? `${project.name} — Case Study | EnG Shiine` : 'Case Study | EnG Shiine',
    description: details?.solution.en,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  const details = projectDetails[params.slug];
  if (!project || !details) notFound();
  return <CaseStudy project={project} details={details} />;
}
