import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";
import { Giscus } from "@/components/giscus";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = allPosts[currentIndex + 1] ?? null;
  const nextPost = allPosts[currentIndex - 1] ?? null;

  return (
    <article className="space-y-8">
      {/* 헤더 */}
      <div className="space-y-4 pb-8 border-b">
        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <Link key={tag} href={`/tags/${tag}`}>
              <Badge variant="secondary" className="text-xs hover:bg-secondary/80 transition-colors">
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
        <h1 className="text-3xl font-bold leading-tight">{post.title}</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <time>{post.date}</time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
      </div>

      {/* 본문 */}
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote
          source={post.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug, rehypeHighlight, rehypeAutolinkHeadings],
            },
          }}
        />
      </div>

      {/* 댓글 */}
      <Giscus />

      {/* 이전/다음 글 */}
      <div className="border-t pt-8 grid grid-cols-2 gap-4">
        <div>
          {prevPost && (
            <Link href={`/blog/${prevPost.slug}`} className="group block space-y-1">
              <span className="text-xs text-muted-foreground">← 이전 글</span>
              <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                {prevPost.title}
              </p>
            </Link>
          )}
        </div>
        <div className="text-right">
          {nextPost && (
            <Link href={`/blog/${nextPost.slug}`} className="group block space-y-1">
              <span className="text-xs text-muted-foreground">다음 글 →</span>
              <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                {nextPost.title}
              </p>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
