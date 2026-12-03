import React from 'react';
import { notFound } from 'next/navigation';
import BlogPostClient from '@/components/blog/detail/BlogPostClient';
import { blogPosts, getPostBySlug } from '@/data/blogData';

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | Ryviom IT Solutions',
      description: 'The requested blog article could not be found.',
    };
  }

  return {
    title: `${post.title} | Ryviom IT Solutions Blog`,
    description: post.excerpt,
    keywords: [
      post.category,
      ...(post.tags || []),
      'Ryviom IT Solutions',
      'Technology Insights',
      'Software Engineering',
      'Digital Transformation',
    ],
    openGraph: {
      title: `${post.title} | Ryviom IT Solutions Blog`,
      description: post.excerpt,
      type: 'article',
      url: `https://ryviom.com/blog/${post.slug}`,
      siteName: 'Ryviom IT Solutions',
      publishedTime: post.date,
      authors: [post.author?.name || 'Ryviom Tech Team'],
      images: [
        {
          url: post.coverImage || '/logo/ryviom-logo.png',
          width: 1200,
          height: 630,
          alt: `${post.title} - Ryviom IT Solutions`,
        },
      ],
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
