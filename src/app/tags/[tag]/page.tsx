import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return Object.keys(tags).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return { title: `#${tag}` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);

  if (posts.length === 0) notFound();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">#{tag}</h1>
        <p className="text-muted-foreground text-sm">{posts.length}개의 글</p>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.slug} className="group border-b pb-6 last:border-0">
            <Link href={`/blog/${post.slug}`} className="block space-y-2">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <time className="text-xs text-muted-foreground shrink-0">{post.date}</time>
              </div>
              {post.summary && (
                <p className="text-sm text-muted-foreground">{post.summary}</p>
              )}
              <div className="flex gap-1 flex-wrap">
                {post.tags.map((t) => (
                  <Badge key={t} variant={t === tag ? "default" : "secondary"} className="text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
