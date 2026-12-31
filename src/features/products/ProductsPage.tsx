import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  ExternalLink,
  Globe2,
  Landmark,
  PieChart,
  Repeat,
  ShieldCheck,
  TrendingUp,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { SectionId } from '../../shared/types/routes';
import {
  productCategories,
  productGroupThemes,
  products,
  type ProductCategory,
  type ProductIconKey,
  type ProductItem,
} from './data';

const iconMap: Record<ProductIconKey, LucideIcon> = {
  'shield-check': ShieldCheck,
  'pie-chart': PieChart,
  landmark: Landmark,
  building: Building2,
  globe: Globe2,
  'trending-up': TrendingUp,
  repeat: Repeat,
  banknote: Banknote,
};

interface ProductsPageProps {
  onNavigate?: (section: SectionId) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProduct && !dialog.open) {
      dialog.showModal();
    } else if (!activeProduct && dialog.open) {
      dialog.close();
    }
  }, [activeProduct]);

  useEffect(() => {
    if (!activeProduct) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [activeProduct]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortTagline.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.regulator.toLowerCase().includes(q) ||
        item.whoItSuits.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % productCategories.length
          : (idx - 1 + productCategories.length) % productCategories.length;
      const nextId = productCategories[nextIdx].id;
      setSelectedCategory(nextId);
      document.getElementById(`prod-tab-${nextId}`)?.focus();
    }
  };

  const handleJump = (section: SectionId) => {
    setActiveProduct(null);
    onNavigate?.(section);
  };

  const activeDialogTheme = activeProduct ? productGroupThemes[activeProduct.category] : null;

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[66ch]">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Products and wealth solutions
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Eight focused offerings color-grouped by purpose: core investments, fixed income, UHNI &amp; GIFT City mandates, protection, and free loan comparisons. Select any tile to inspect details.
            </p>
          </div>
          <div className="w-full md:w-72 shrink-0">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or regulators"
              className="w-full px-3.5 py-2.5 type-sm"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink)',
                borderRadius: '8px',
              }}
            />
          </div>
        </div>

        {/* Category filter tabs with matching group color dots */}
        <div role="tablist" aria-label="Product categories" className="tablist-scroller mt-8">
          {productCategories.map((cat, idx) => {
            const isSelected = selectedCategory === cat.id;
            const dotColor = cat.id === 'all' ? undefined : productGroupThemes[cat.id].dotColor;
            return (
              <button
                key={cat.id}
                id={`prod-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedCategory(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="tab-btn inline-flex items-center gap-2"
              >
                {dotColor && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: dotColor }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Balanced color-grouped 4x2 grid (2x4 on tablet, 1-col on mobile) */}
        <div
          role="tabpanel"
          aria-labelledby={`prod-tab-${selectedCategory}`}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filtered.length === 0 ? (
            <p className="py-12 type-body sm:col-span-2 lg:col-span-4" style={{ color: 'var(--ink-muted)' }}>
              No matching products found. Clear your search filter to view all entries.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = iconMap[item.icon];
              const theme = productGroupThemes[item.category];
              const isDarkTile = Boolean(theme.isDark);

              return (
                <article
                  key={item.id}
                  className={`${isDarkTile ? 'on-dark' : ''} group p-5 sm:p-6 flex flex-col justify-between min-h-[280px] transition-[border-color,transform,box-shadow] duration-150 hover:-translate-y-0.5`}
                  style={{
                    backgroundColor: theme.cardBg,
                    color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)',
                    border: `1px solid ${theme.cardBorder}`,
                    borderTop: `3.5px solid ${theme.stripe}`,
                    borderRadius: '12px',
                    boxShadow: isDarkTile ? '0 10px 26px rgba(0, 6, 82, 0.16)' : 'var(--shadow-card)',
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]"
                        style={{
                          backgroundColor: theme.iconBg,
                          border: `1px solid ${theme.cardBorder}`,
                          color: theme.iconColor,
                        }}
                      >
                        <Icon size={19} strokeWidth={1.85} />
                      </span>
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold leading-tight text-right"
                        style={{
                          backgroundColor: theme.pillBg,
                          color: theme.pillText,
                        }}
                      >
                        {item.categoryLabel}
                      </span>
                    </div>

                    <h3
                      className="mt-4 type-body font-bold"
                      style={{ color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)' }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="mt-1.5 text-xs font-semibold leading-snug"
                      style={{ color: theme.accent }}
                    >
                      {item.shortTagline}
                    </p>
                    <p
                      className="mt-2.5 text-xs sm:text-sm leading-relaxed"
                      style={{ color: isDarkTile ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)' }}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-3.5 flex items-center justify-between gap-2"
                    style={{
                      borderTop: isDarkTile
                        ? '1px solid rgba(183, 194, 255, 0.2)'
                        : `1px solid ${theme.cardBorder}`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(item)}
                      className="text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer transition-colors duration-150 hover:underline"
                      style={{
                        background: 'transparent',
                        border: 0,
                        padding: 0,
                        color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)',
                      }}
                    >
                      View details
                      <ArrowRight size={13} strokeWidth={2} />
                    </button>

                    {item.actionUrl ? (
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold inline-flex items-center gap-1 hover:underline"
                        style={{ color: theme.accent }}
                      >
                        {item.actionLabel ?? 'Open link'}
                        <ExternalLink size={12} strokeWidth={2} />
                      </a>
                    ) : (
                      <span
                        className="text-xs font-medium tabular-nums"
                        style={{ color: isDarkTile ? 'var(--ink-on-dark-muted)' : 'var(--ink-subtle)' }}
                      >
                        {item.regulator}
                      </span>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Side-by-side responsive comparison table with matching group color dots */}
        <section className="mt-20">
          <h3 id="product-comparison-caption" className="type-heading" style={{ color: 'var(--ink)' }}>
            Quick comparison across offerings
          </h3>
          <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Indicative minimums, horizons, liquidity profiles, and regulators across all eight product areas.
          </p>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="product-comparison-caption"
            className="table-wrapper mt-8"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <table className="wealth-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Group</th>
                  <th scope="col">Typical minimum</th>
                  <th scope="col">Horizon</th>
                  <th scope="col">Liquidity</th>
                  <th scope="col">Regulator</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => {
                  const theme = productGroupThemes[item.category];
                  return (
                    <tr key={item.id}>
                      <th scope="row">{item.name}</th>
                      <td data-label="Group">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
                          style={{ color: theme.isDark ? '#000652' : theme.accent }}
                        >
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: theme.dotColor }}
                          />
                          {item.categoryLabel}
                        </span>
                      </td>
                      <td data-label="Typical minimum" className="tabular-nums">
                        {item.minimumIndicative}
                      </td>
                      <td data-label="Horizon" className="tabular-nums">
                        {item.horizon}
                      </td>
                      <td data-label="Liquidity">{item.liquidity}</td>
                      <td data-label="Regulator">{item.regulator}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Native accessible product detail dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveProduct(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setActiveProduct(null);
          }
        }}
        className="w-[min(92vw,680px)] max-h-[90dvh] p-0 m-auto backdrop:bg-black/50 rounded-xl overflow-y-auto overscroll-contain"
        style={{
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
          border: '1px solid var(--border)',
          borderTop: activeDialogTheme ? `4px solid ${activeDialogTheme.stripe}` : '1px solid var(--border)',
        }}
      >
        {activeProduct && activeDialogTheme && (() => {
          const ActiveIcon = iconMap[activeProduct.icon];
          const dialogAccent = activeDialogTheme.isDark ? '#242b6e' : activeDialogTheme.accent;
          const dialogIconBg = activeDialogTheme.isDark ? 'rgba(0, 6, 82, 0.08)' : activeDialogTheme.iconBg;
          const dialogIconColor = activeDialogTheme.isDark ? '#000652' : activeDialogTheme.iconColor;
          return (
            <div className="p-6 sm:p-8">
              <div
                className="flex items-start justify-between gap-4 pb-5"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"
                    style={{
                      backgroundColor: dialogIconBg,
                      border: '1px solid var(--border)',
                      color: dialogIconColor,
                    }}
                  >
                    <ActiveIcon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
                      {activeProduct.name}
                    </h3>
                    <p className="mt-1 type-sm font-semibold" style={{ color: dialogAccent }}>
                      {activeProduct.categoryLabel} · {activeProduct.regulator}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label="Close product details"
                  className="p-2 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                    borderRadius: '10px',
                  }}
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>

              <p className="mt-5 type-body prose-measure" style={{ color: 'var(--ink)' }}>
                {activeProduct.summary}
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 pl-5 type-body" style={{ color: 'var(--ink-muted)' }}>
                {activeProduct.keyPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <dl
                className="mt-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 type-sm"
                style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
              >
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Typical minimum</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
                    {activeProduct.minimumIndicative}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Horizon</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
                    {activeProduct.horizon}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Liquidity</dt>
                  <dd className="mt-0.5 font-semibold" style={{ color: 'var(--ink)' }}>
                    {activeProduct.liquidity}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--ink-muted)' }}>Suited for</dt>
                  <dd className="mt-0.5 font-semibold" style={{ color: 'var(--ink)' }}>
                    {activeProduct.whoItSuits}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt style={{ color: 'var(--ink-muted)' }}>Tax context</dt>
                  <dd className="mt-0.5" style={{ color: 'var(--ink)' }}>
                    {activeProduct.taxNote}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {activeProduct.actionUrl ? (
                  <a
                    href={activeProduct.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {activeProduct.actionLabel ?? 'Open link'}
                    <ExternalLink size={16} strokeWidth={2} />
                  </a>
                ) : activeProduct.jumpSection ? (
                  <button
                    type="button"
                    onClick={() => handleJump(activeProduct.jumpSection!)}
                    className="btn-primary"
                  >
                    {activeProduct.actionLabel ?? 'Continue'}
                    <ArrowRight size={16} strokeWidth={2} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleJump('contact')}
                    className="btn-primary"
                  >
                    Ask about this product
                    <ArrowRight size={16} strokeWidth={2} />
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </dialog>
    </div>
  );
}

export default ProductsPage;
