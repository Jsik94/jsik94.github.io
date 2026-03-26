import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);
  const tags = getAllTags();
  const topTags = Object.entries(tags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div className="space-y-12">
      {/* 소개 */}
      <section>
        <h1 className="text-3xl font-bold mb-2">jsik94</h1>
        <p className="text-muted-foreground">개발 기술 블로그 & 노트 정리</p>
      </section>

      {/* 최신 글 */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">최신 글</h2>
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            전체 보기 →
          </Link>
        </div>
        <div className="space-y-4">
          {posts.length === 0 ? (
            <p className="text-muted-foreground text-sm">아직 작성된 글이 없습니다.</p>
          ) : (
            posts.map((post) => (
              <article key={post.slug} className="group">
                <Link href={`/blog/${post.slug}`} className="block space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                      {post.title}
                    </h3>
                    <time className="text-xs text-muted-foreground shrink-0">{post.date}</time>
                  </div>
                  {post.summary && (
                    <p className="text-sm text-muted-foreground line-clamp-1">{post.summary}</p>
                  )}
                  <div className="flex gap-1 flex-wrap">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Link>
              </article>
            ))
          )}
        </div>
      </section>

      {/* 태그 */}
      {topTags.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4">태그</h2>
          <div className="flex flex-wrap gap-2">
            {topTags.map(([tag, count]) => (
              <Link key={tag} href={`/tags/${tag}`}>
                <Badge variant="outline" className="hover:bg-secondary transition-colors cursor-pointer">
                  {tag} <span className="ml-1 text-muted-foreground">{count}</span>
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
