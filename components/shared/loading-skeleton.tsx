export function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-muted rounded-lg h-12 animate-pulse" />
      ))}
    </div>
  );
}

export function TableLoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="bg-muted rounded-lg h-16 animate-pulse flex gap-4 p-4"
        >
          <div className="bg-muted-foreground/10 rounded w-12 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="bg-muted-foreground/10 rounded h-3 w-1/4" />
            <div className="bg-muted-foreground/10 rounded h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
