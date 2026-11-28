import { ProductCard } from "@/components/product/ProductCard";
import { ShopLogo } from "@/components/product/ShopLogo";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getProduct, shops, totalProducts } from "@/content/shops";
import type { Product, ShopField } from "@/content/types";
import { fmt, t } from "@/i18n";
import { formatNumber } from "@/lib/format";

const FIELDS: ShopField[] = ["wine", "flowers", "books"];
/** Product cards per kind of shop; a last tile says how many more there are. */
const CARDS = 4;

/** A few products for one kind of shop, taken from each of its shops in turn. */
function samplesFor(field: ShopField): Product[] {
  const fieldShops = shops.filter((s) => s.field === field);
  const out: Product[] = [];
  for (let round = 0; out.length < CARDS && fieldShops.some((s) => s.previewProductIds[round]); round++) {
    for (const s of fieldShops) {
      const id = s.previewProductIds[round];
      if (id && out.length < CARDS) out.push(getProduct(id));
    }
  }
  return out;
}

/**
 * The shops on Agora, one section per kind of shop (wine, flowers, books), one under the other:
 * headline totals, then for each kind its shops, a few products and how many more there are.
 */
export function ShopsSection() {
  const sh = t.home.shops;
  return (
    <Section id="shops" labelledBy="shops-title" className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <SectionHeader id="shops-title" eyebrow={sh.eyebrow} title={sh.title} lead={sh.lead} />
        <Reveal delay={0.08}>
          <dl className="flex flex-wrap gap-x-7 gap-y-6 sm:gap-x-10">
            {[
              { value: formatNumber(totalProducts), label: sh.stats.products },
              { value: String(shops.length), label: sh.stats.shops },
              { value: "1", label: sh.stats.question },
            ].map((x) => (
              <div key={x.label} className="flex max-w-[9rem] flex-col-reverse">
                <dt className="mt-2 text-[12px] leading-snug text-fg-muted">{x.label}</dt>
                <dd className="type-figure text-3xl leading-none text-fg sm:text-5xl">{x.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-14 flex flex-col gap-4">
        {FIELDS.map((f) => (
          <FieldSection key={f} field={f} />
        ))}
      </div>
    </Section>
  );
}

function FieldSection({ field }: { field: ShopField }) {
  const sh = t.home.shops;
  const fieldShops = shops.filter((s) => s.field === field);
  const total = fieldShops.reduce((n, s) => n + s.productCount, 0);
  const items = samplesFor(field);
  const name = sh.fields[field];
  const titleId = `shops-${field}`;

  return (
    <Reveal>
      <section aria-labelledby={titleId} className="rounded-[26px] border border-line bg-surface/40 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h3 id={titleId} className="text-[1.75rem] leading-none font-light text-fg sm:text-[2rem]">
              {name}
            </h3>
            <p className="mt-2.5 text-[14px] text-fg-muted tabular-nums">
              {fmt(sh.fieldSummary, { products: formatNumber(total), shops: fieldShops.length })}
            </p>
          </div>
          <ul aria-label={fmt(sh.shopsIn, { field: name })} className="flex flex-wrap gap-1.5">
            {fieldShops.map((s) => (
              <li key={s.id}>
                <a
                  href={`https://${s.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={fmt(sh.visit, { domain: s.domain })}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-bg/60 pr-3 pl-1 text-[13px] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  <ShopLogo shop={s} className="size-7 rounded-full" />
                  {s.shortName ?? s.name}
                  <span className="text-fg-subtle tabular-nums">{formatNumber(s.productCount)}</span>
                  <span className="sr-only">{t.common.openInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((p) => (
            <li key={p.id} className="min-w-0">
              <ProductCard product={p} size="sm" />
            </li>
          ))}
          <li className="col-span-2 min-w-0 sm:col-span-2 lg:col-span-1">
            <div className="flex h-full min-h-32 flex-col justify-center gap-2 rounded-[14px] border border-dashed border-accent-line bg-accent-soft p-4">
              <p className="type-figure text-3xl leading-none text-fg tabular-nums">{fmt(sh.more, { count: formatNumber(total - items.length) })}</p>
              <p className="text-[12px] leading-snug text-fg-muted">{fmt(sh.moreBody, { field: sh.moreNouns[field] })}</p>
            </div>
          </li>
        </ul>
      </section>
    </Reveal>
  );
}
