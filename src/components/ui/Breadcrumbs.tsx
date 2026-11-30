import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb trail (pairs with BreadcrumbList structured data). */
export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-display text-[0.68rem] tracking-[0.25em] text-muted uppercase">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-white">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="transition-colors hover:text-cyan">
                    {item.name}
                  </Link>
                  <ChevronRight aria-hidden className="h-3 w-3 text-dim" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
