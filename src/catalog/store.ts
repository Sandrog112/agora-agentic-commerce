// File-based catalog store: data/catalog/<merchant_id>.json, plus the merchant registry.
// Swap for SQLite/Postgres later without touching importers or the MCP server.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { CatalogFile, Merchant, Product } from "./schema.ts";
import { DATA } from "../lib/paths.ts";

const CATALOG_DIR = join(DATA, "catalog");

export function loadMerchants(): Merchant[] {
  return JSON.parse(readFileSync(join(DATA, "merchants.json"), "utf8"));
}

export function saveCatalog(file: CatalogFile) {
  mkdirSync(CATALOG_DIR, { recursive: true });
  writeFileSync(join(CATALOG_DIR, `${file.merchant_id}.json`), JSON.stringify(file, null, 2));
}

export function loadCatalog(merchantId?: string): Product[] {
  if (!existsSync(CATALOG_DIR)) return [];
  const files = readdirSync(CATALOG_DIR).filter(f => f.endsWith(".json") && (!merchantId || f === `${merchantId}.json`));
  return files.flatMap(f => (JSON.parse(readFileSync(join(CATALOG_DIR, f), "utf8")) as CatalogFile).products);
}
