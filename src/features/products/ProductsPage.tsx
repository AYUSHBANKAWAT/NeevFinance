import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  Compass,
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
  products,
  type ProductCategory,
  type ProductIconKey,
  type ProductItem,
} from './data';

const iconMap: Record<ProductIconKey, LucideIcon> = {
  compass: Compass,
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
        item.whoItSuits.toLowerCase().includes(q);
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

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[66ch]">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Products and wealth solutions
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Nine focused offerings covering AI-assisted planning, protection, investments, fixed income, UHNI mandates, global GIFT City access, P2P lending, and free loan comparisons. Select any tile to inspect details.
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
                borderRadius: '2px',
              }}
            />
          </div>
        </div>

        {/* Category filter tabs */}
        <div role="tablist" aria-label="Product categories" className="tablist-scroller mt-8">
          {productCategories.map((cat, idx) => (
            <button
              key={cat.id}
              id={`prod-tab-${cat.id}`}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              tabIndex={selectedCategory === cat.id ? 0 : -1}
              onClick={() => setSelectedCategory(cat.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className="tab-btn"
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Balanced 3x3 Modular Tile Grid */}
        <div
          role="tabpanel"
          aria-labelledby={`prod-tab-${selectedCategory}`}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.length === 0 ? (
            <p className="py-12 type-body" style={{ color: 'var(--ink-muted)' }}>
              No matching products found. Clear your search filter to view all entries.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconMap[item.icon];
              const isDarkTile = Boolean(item.featured);
              const isSubtleTile = !isDarkTile && idx % 3 === 1;

              return (
                <article
                  key={item.id}
                  className={`${isDarkTile ? 'on-dark' : ''} group p-6 sm:p-7 flex flex-col justify-between min-h-[268px] transition-[border-color,transform] duration-150 hover:-translate-y-0.5`}
                  style={{
                    backgroundColor: isDarkTile
                      ? 'var(--surface-ink)'
                      : isSubtleTile
                        ? 'var(--surface-subtle)'
                        : 'var(--surface)',
                    color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)',
                    border: isDarkTile ? '1px solid var(--border-dark)' : '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: isDarkTile ? '0 8px 24px rgba(0, 6, 82, 0.16)' : 'var(--shadow-card)',
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center"
                        style={{
                          backgroundColor: isDarkTile
                            ? 'rgba(200, 168, 102, 0.16)'
                            : isSubtleTile
                              ? 'var(--surface)'
                              : 'var(--surface-subtle)',
                          border: isDarkTile
                            ? '1px solid rgba(200, 168, 102, 0.35)'
                            : '1px solid var(--border)',
                          color: isDarkTile ? 'var(--accent-brass)' : 'var(--accent)',
                          borderRadius: '12px',
                    boxShadow: isDarkTile ? '0 8px 24px rgba(0, 6, 82, 0.16)' : 'var(--shadow-card)',
                        }}
                      >
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <span
                        className="type-sm font-medium text-right"
                        style={{ color: isDarkTile ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)' }}
                      >
                        {item.regulator}
                      </span>
                    </div>

                    <h3 className="mt-5 type-body font-bold" style={{ color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)' }}>
                      {item.name}
                    </h3>
                    <p
                      className="mt-2 type-sm"
                      style={{ color: isDarkTile ? 'var(--accent-brass)' : 'var(--accent)' }}
                    >
                      {item.shortTagline}
                    </p>
                    <p
                      className="mt-3 type-sm"
                      style={{ color: isDarkTile ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)' }}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <div
                    className="mt-6 pt-4 flex items-center justify-between gap-3"
                    style={{
                      borderTop: isDarkTile ? '1px solid var(--border-dark)' : '1px solid var(--border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(item)}
                      className="type-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 hover:underline"
                      style={{
                        background: 'transparent',
                        border: 0,
                        padding: 0,
                        color: isDarkTile ? 'var(--ink-on-dark)' : 'var(--ink)',
                      }}
                    >
                      View details
                      <ArrowRight size={14} strokeWidth={2} />
                    </button>

                    {item.actionUrl ? (
                      <a
                        href={item.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-sm font-semibold inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        {item.actionLabel ?? 'Open link'}
                        <ExternalLink size={13} strokeWidth={2} />
                      </a>
                    ) : (
                      <span
                        className="type-sm tabular-nums"
                        style={{ color: isDarkTile ? 'var(--ink-on-dark-muted)' : 'var(--ink-muted)' }}
                      >
                        {item.horizon}
                      </span>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Side-by-side responsive comparison table */}
        <section className="mt-20">
          <h3 id="product-comparison-caption" className="type-heading" style={{ color: 'var(--ink)' }}>
            Quick comparison across offerings
          </h3>
          <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Indicative minimums, horizons, liquidity profiles, and regulators across all nine product areas.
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
                  <th scope="col">Typical minimum</th>
                  <th scope="col">Horizon</th>
                  <th scope="col">Liquidity</th>
                  <th scope="col">Regulator</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">{item.name}</th>
                    <td data-label="Typical minimum" className="tabular-nums">
                      {item.minimumIndicative}
                    </td>
                    <td data-label="Horizon" className="tabular-nums">
                      {item.horizon}
                    </td>
                    <td data-label="Liquidity">{item.liquidity}</td>
                    <td data-label="Regulator">{item.regulator}</td>
                  </tr>
                ))}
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
        className="w-[min(92vw,680px)] p-0 m-auto backdrop:bg-black/50"
        style={{
          backgroundColor: 'var(--surface)',
          color: 'var(--ink)',
          border: '1px solid var(--border)',
          borderRadius: '2px',
        }}
      >
        {activeProduct && (() => {
          const ActiveIcon = iconMap[activeProduct.icon];
          return (
            <div className="p-6 sm:p-8">
              <div
                className="flex items-start justify-between gap-4 pb-5"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--accent)',
                      borderRadius: '10px',
                    }}
                  >
                    <ActiveIcon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
                      {activeProduct.name}
                    </h3>
                    <p className="mt-1 type-sm font-medium" style={{ color: 'var(--accent)' }}>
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
