export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">{intro}</p>
    </div>
  );
}
