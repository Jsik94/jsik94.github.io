import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Tags",
  description: "태그 목록",
};

export default function TagsPage() {
  const tags = getAllTags();
  const sortedTags = Object.entries(tags).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tags</h1>
        <p className="text-muted-foreground text-sm">{sortedTags.length}개의 태그</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {sortedTags.map(([tag, count]) => (
          <Link key={tag} href={`/tags/${tag}`}>
            <Badge variant="outline" className="text-sm px-3 py-1 hover:bg-secondary transition-colors cursor-pointer">
              {tag}
              <span className="ml-2 text-muted-foreground">{count}</span>
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
