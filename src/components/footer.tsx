export function Footer() {
  return (
    <footer className="border-t py-8 mt-16">
      <div className="mx-auto max-w-3xl px-4 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} jsik94. Built with Next.js & shadcn/ui.</p>
      </div>
    </footer>
  );
}
