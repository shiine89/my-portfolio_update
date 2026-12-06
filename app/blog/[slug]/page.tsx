import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPost from '@/components/BlogPost';
import { posts } from '@/lib/posts';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Blog' };
  const url = `/blog/${post.slug}`;
  return {
    title: post.title.en,
    description: post.excerpt.en,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title.en,
      description: post.excerpt.en,
      publishedTime: post.date,
      authors: ['Eng. Shiine'],
      tags: post.tags,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}
