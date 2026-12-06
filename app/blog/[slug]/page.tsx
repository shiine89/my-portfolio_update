import { notFound } from 'next/navigation';
import BlogPost from '@/components/BlogPost';
import { posts } from '@/lib/posts';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  return {
    title: post ? `${post.title.en} | EnG Shiine` : 'Blog | EnG Shiine',
    description: post?.excerpt.en,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return <BlogPost post={post} />;
}
