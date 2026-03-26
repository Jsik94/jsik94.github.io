import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "소개",
};

export default function AboutPage() {
  return (
    <div className="space-y-8 prose prose-neutral dark:prose-invert max-w-none">
      <h1>About</h1>
      <p className="text-muted-foreground">내용을 채워주세요.</p>
    </div>
  );
}
