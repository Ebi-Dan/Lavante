export const CATALOG_PAGE_SIZE = 12;

export type CatalogSearchParams = {
  q?: string | string[];
  page?: string | string[];
};

export function getRequestedPage(value: CatalogSearchParams["page"]) {
  if (typeof value !== "string") return 1;
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}
