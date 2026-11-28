export function MarkerLabel({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <span className="inline-block rounded-marker bg-marker px-1.5 text-meta text-ink">{children}</span>
  );
}
