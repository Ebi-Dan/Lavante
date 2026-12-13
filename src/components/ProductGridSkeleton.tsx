export default function ProductGridSkeleton({
  className,
  count = 8,
}: {
  className: string;
  count?: number;
}) {
  return (
    <div role="status" aria-label="Loading products" aria-busy="true" className={className}>
      <span className="sr-only">Loading products</span>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[4/5] bg-[#f2f2ef]" />
          <div className="mt-4 h-3 w-1/3 bg-[#f2f2ef]" />
          <div className="mt-2 h-4 w-2/3 bg-[#f2f2ef]" />
          <div className="mt-3 h-4 w-1/4 bg-[#f2f2ef]" />
        </div>
      ))}
    </div>
  );
}
