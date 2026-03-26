import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description: "모든 글 목록",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-muted-foreground text-sm">{posts.length}개의 글</p>
      </div>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">아직 작성된 글이 없습니다.</p>
        ) : (
          posts.map((post) => (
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
                <div className="flex items-center gap-3">
                  <div className="flex gap-1 flex-wrap">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground ml-auto">{post.readingTime}</span>
                </div>
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
