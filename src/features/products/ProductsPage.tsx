import { useMemo, useState } from 'react';
import {
  Briefcase,
  Building2,
  Compass,
  FileText,
  Landmark,
  LayoutGrid,
  PieChart,
  Receipt,
  Repeat,
  ShieldCheck,
  Target,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { productCategories, products, type ProductCategory, type ProductIconKey } from './data';

const iconMap: Record<ProductIconKey, LucideIcon> = {
  'pie-chart': PieChart,
  'shield-check': ShieldCheck,
  building: Building2,
  'trending-up': TrendingUp,
  landmark: Landmark,
  'file-text': FileText,
  'layout-grid': LayoutGrid,
  repeat: Repeat,
  target: Target,
  compass: Compass,
  receipt: Receipt,
  briefcase: Briefcase,
};

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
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

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[66ch]">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            Products and advisory offerings
          </h2>
          <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Every financial product distributed by Neev Wealth Creators across mutual funds, insurance, fixed income, PMS/AIF, Smallcase, P2P lending, and goal-based advisory.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div role="tablist" aria-label="Product categories" className="tablist-scroller flex-1">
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

          <div className="w-full lg:w-72 shrink-0">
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

        <div
          role="tabpanel"
          aria-labelledby={`prod-tab-${selectedCategory}`}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {filtered.length === 0 ? (
            <p className="py-12 type-body" style={{ color: 'var(--ink-muted)' }}>
              No matching products found. Clear your search filter to view all entries.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <article
                  key={item.id}
                  className="py-8 flex flex-col justify-between"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center"
                        style={{
                          backgroundColor: 'var(--surface-subtle)',
                          border: '1px solid var(--border)',
                          color: 'var(--accent)',
                          borderRadius: '2px',
                        }}
                      >
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="type-sm font-medium" style={{ color: 'var(--accent)' }}>
                          {item.categoryLabel} · {item.regulator}
                        </p>
                        <h3 className="mt-1 type-body font-bold" style={{ color: 'var(--ink)' }}>
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                      {item.summary}
                    </p>
                    <ul className="mt-4 flex flex-col gap-2 pl-5 type-body" style={{ color: 'var(--ink)' }}>
                      {item.keyPoints.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <dl
                    className="mt-6 pt-4 grid grid-cols-2 gap-4 type-sm"
                    style={{ borderTop: '1px solid var(--border)' }}
                  >
                    <div>
                      <dt style={{ color: 'var(--ink-muted)' }}>Horizon</dt>
                      <dd className="mt-0.5 font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
                        {item.horizon}
                      </dd>
                    </div>
                    <div>
                      <dt style={{ color: 'var(--ink-muted)' }}>Liquidity</dt>
                      <dd className="mt-0.5 font-semibold" style={{ color: 'var(--ink)' }}>
                        {item.liquidity}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt style={{ color: 'var(--ink-muted)' }}>Tax context</dt>
                      <dd className="mt-0.5" style={{ color: 'var(--ink)' }}>
                        {item.taxNote}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })
          )}
        </div>

        <section className="mt-20">
          <h3 id="product-comparison-caption" className="type-heading" style={{ color: 'var(--ink)' }}>
            Quick comparison across offerings
          </h3>
          <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Indicative thresholds and governance references across core Neev Wealth Creators offerings.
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
    </div>
  );
}

export default ProductsPage;
