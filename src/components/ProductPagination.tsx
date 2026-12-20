import Link from "next/link";

type ProductPaginationProps = {
  page: number;
  pageSize: number;
  totalItems: number;
  pathname: string;
  query?: string;
};

export default function ProductPagination({
  page,
  pageSize,
  totalItems,
  pathname,
  query,
}: ProductPaginationProps) {
  const pageCount = Math.ceil(totalItems / pageSize);
  if (pageCount < 2) return null;

  const hrefForPage = (targetPage: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (targetPage > 1) params.set("page", String(targetPage));
    const search = params.toString();
    return search ? `${pathname}?${search}` : pathname;
  };

  return (
    <nav aria-label="Product pages" className="mt-12 flex items-center justify-center gap-5">
      {page > 1 ? (
        <Link href={hrefForPage(page - 1)} className="px-3 py-2 text-xs font-bold uppercase tracking-wider underline underline-offset-4">
          Previous
        </Link>
      ) : (
        <span className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-black/30">Previous</span>
      )}
      <span aria-current="page" className="text-sm text-black/65">
        Page {page} of {pageCount}
      </span>
      {page < pageCount ? (
        <Link href={hrefForPage(page + 1)} className="px-3 py-2 text-xs font-bold uppercase tracking-wider underline underline-offset-4">
          Next
        </Link>
      ) : (
        <span className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-black/30">Next</span>
      )}
    </nav>
  );
}
