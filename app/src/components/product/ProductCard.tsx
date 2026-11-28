import { ArrowUpRight } from "lucide-react";
import { getShop } from "@/content/shops";
import type { Product, StockStatus } from "@/content/types";
import { fmt, t } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { ProductArt } from "./ProductArt";

export function StockLabel({ status, quantity }: { status: StockStatus; quantity?: number }) {
  const text =
    status === "out_of_stock"
      ? t.product.outOfStock
      : status === "low_stock" && quantity
        ? fmt(t.product.lowStock, { count: quantity })
        : t.product.inStock;
  return (
    <span className={cn("inline-flex items-center gap-1.5", status === "out_of_stock" ? "text-fg-subtle" : "text-fg-muted")}>
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          status === "out_of_stock" ? "bg-fg-subtle/60" : "bg-accent",
          status === "low_stock" && "animate-pulse-dot",
        )}
      />
      {text}
    </span>
  );
}

type ProductCardProps = {
  product: Product;
  size?: "sm" | "md";
  /**
   * When true, "View in shop" is a real link to the product page (new tab).
   * Mock-ups (chat screens, previews) keep it decorative.
   */
  interactive?: boolean;
  showShop?: boolean;
  className?: string;
};

/** Product card, styled like the cards Agora shows inside assistants. */
export function ProductCard({ product, size = "md", interactive = false, showShop = true, className }: ProductCardProps) {
  const shop = getShop(product.shopId);
  const sm = size === "sm";
  const cta = (
    <>
      {t.product.viewInShop}
      <ArrowUpRight aria-hidden className={sm ? "size-3" : "size-3.5"} />
    </>
  );
  const ctaClass = cn(
    "mt-auto inline-flex w-full items-center justify-center gap-1 bg-btn font-normal text-on-btn transition-colors",
    sm ? "h-7 rounded-[8px] text-[11px]" : "h-9 rounded-[10px] text-[13px]",
    interactive && "hover:bg-btn-hover",
  );

  return (
    <article
      className={cn(
        "flex h-full min-w-0 flex-col overflow-hidden border border-line bg-surface shadow-card",
        sm ? "rounded-[14px]" : "rounded-2xl",
        className,
      )}
    >
      <div className="relative aspect-[4/3] border-b border-line">
        {product.imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageSrc}
            alt={product.imageAlt ?? fmt(t.product.imageAlt, { name: product.name })}
            className="h-full w-full object-cover"
          />
        ) : (
          <ProductArt shape={product.art.shape} variant={product.art.variant} />
        )}
        {product.badge && (
          <span
            className={cn(
              "absolute top-2 left-2 rounded-full bg-accent font-medium text-on-accent",
              sm ? "px-1.5 py-px text-[9px]" : "px-2 py-0.5 text-[11px]",
            )}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col", sm ? "gap-1 p-2.5" : "gap-1.5 p-3.5")}>
        {showShop && (
          <p className={cn("truncate text-fg-subtle", sm ? "text-[10px]" : "text-xs")}>
            <span className="sr-only">{fmt(t.product.soldBy, { shop: "" })}</span>
            {shop.name}
          </p>
        )}
        <h3 className={cn("line-clamp-2 leading-snug font-normal text-fg", sm ? "text-[12px]" : "text-sm")}>
          {product.name}
        </h3>
        <p className={cn("truncate text-fg-muted", sm ? "text-[10px]" : "text-xs")}>{product.detail}</p>

        <div className={cn("flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5", sm ? "mt-1 mb-1.5" : "mt-1.5 mb-2.5")}>
          <p className="flex items-baseline gap-1.5">
            <span
              className={cn("text-fg tabular-nums", sm ? "text-[13px]" : "text-base")}
              data-currency={shop.currency.code}
            >
              {formatPrice(product.price, shop.currency)}
            </span>
            {product.compareAt && (
              <span className={cn("text-fg-subtle tabular-nums line-through", sm ? "text-[10px]" : "text-xs")}>
                <span className="sr-only">{fmt(t.product.was, { price: "" })}</span>
                {formatPrice(product.compareAt, shop.currency)}
              </span>
            )}
          </p>
          <span className={sm ? "text-[10px]" : "text-xs"}>
            <StockLabel status={product.stock.status} quantity={product.stock.quantity} />
          </span>
        </div>

        {interactive ? (
          <a href={product.url} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            {cta}
            <span className="sr-only">
              {product.name}, {shop.name} {t.common.openInNewTab}
            </span>
          </a>
        ) : (
          <span className={ctaClass} aria-hidden>
            {cta}
          </span>
        )}
      </div>
    </article>
  );
}
