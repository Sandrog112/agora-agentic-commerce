import type { Product } from "../catalog/schema.ts";

/** One importer per merchant website. Keep site-specific knowledge here and nowhere else. */
export interface Importer {
  merchantId: string;
  /** Product page URLs to read, at most `limit`. */
  discover(limit: number): Promise<string[]>;
  /** Turn one fetched product page into a Product, or null if the page isn't a product. */
  parse(url: string, html: string, fetchedAt: string): Product | null;
}
