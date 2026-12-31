import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, ExternalLink, FileDown } from 'lucide-react';
import { envConfig } from '../../shared/config/env';
import { investorForms } from '../../shared/config/siteConfig';
import { notificationCategories, type FinanceNotification, type NotificationCategory } from './data';
import { fetchNotifications, parseSavedIds } from './feedService';

const STORAGE_KEY = 'neev-saved-notices';

export function NotificationsPage() {
  const [items, setItems] = useState<FinanceNotification[]>([]);
  const [feedSource, setFeedSource] = useState<'demo' | 'live'>('demo');
  const [category, setCategory] = useState<NotificationCategory>('all');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'saved'>('newest');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return parseSavedIds(localStorage.getItem(STORAGE_KEY));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    fetchNotifications().then((result) => {
      if (!active) return;
      setItems(result.items);
      setFeedSource(result.source);
      setExpandedId((prev) => prev ?? result.items[0]?.id ?? null);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      const matchesSaved = sortOrder !== 'saved' || savedIds.includes(item.id);
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authority.toLowerCase().includes(q) ||
        item.impactArea.toLowerCase().includes(q);
      return matchesCat && matchesSaved && matchesQuery;
    });

    return [...list].sort((a, b) =>
      sortOrder === 'oldest'
        ? a.sortDate.localeCompare(b.sortDate)
        : b.sortDate.localeCompare(a.sortDate)
    );
  }, [items, category, query, sortOrder, savedIds]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % notificationCategories.length
          : (idx - 1 + notificationCategories.length) % notificationCategories.length;
      const nextId = notificationCategories[nextIdx].id;
      setCategory(nextId);
      document.getElementById(`notif-tab-${nextId}`)?.focus();
    }
  };

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[66ch]">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            India and finance notifications
          </h2>
          <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Centralized read-only log of RBI monetary policy updates, SEBI circulars, Union Budget and tax checkpoints, AMFI reminders, and FEMA/NRI guidance.
            {feedSource === 'demo'
              ? envConfig.isDev
                ? ' Showing illustrative reference entries (live feeds load via /api/notifications).'
                : ' Showing reference regulatory entries.'
              : ' Live updates fetched from SEBI, Economic Times Markets, LiveMint, and RBI RSS feeds.'}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div role="tablist" aria-label="Notification topics" className="tablist-scroller flex-1">
            {notificationCategories.map((cat, idx) => (
              <button
                key={cat.id}
                id={`notif-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                tabIndex={category === cat.id ? 0 : -1}
                onClick={() => setCategory(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="tab-btn"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <label htmlFor="notif-search" className="sr-only">
              Search notifications
            </label>
            <input
              id="notif-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search circulars or authority"
              className="w-full sm:w-60 px-3.5 py-2.5 type-sm"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink)',
                borderRadius: '2px',
              }}
            />

            <label htmlFor="notif-sort" className="sr-only">
              Filter and sort notifications
            </label>
            <select
              id="notif-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest' | 'saved')}
              className="px-3.5 py-2.5 type-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink)',
                borderRadius: '2px',
              }}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="saved">Saved ({savedIds.length})</option>
            </select>
          </div>
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`notif-tab-${category}`}
          className="mt-8"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {filtered.length === 0 ? (
            <p className="py-12 type-body" style={{ color: 'var(--ink-muted)' }}>
              No notifications match the current selection.
            </p>
          ) : (
            filtered.map((item) => {
              const isExpanded = expandedId === item.id;
              const isSaved = savedIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="py-7"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-3">
                      <p className="type-sm font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
                        {item.date}
                      </p>
                      <p className="mt-1 type-sm" style={{ color: 'var(--ink-muted)' }}>
                        {item.authority}
                      </p>
                    </div>

                    <div className="lg:col-span-7">
                      <h3 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : item.id)}
                          aria-expanded={isExpanded}
                          className="text-left cursor-pointer hover:underline"
                          style={{ background: 'transparent', border: 0, padding: 0, color: 'inherit' }}
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="mt-2 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <div
                          className="mt-5 p-5"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderLeft: '2px solid var(--accent)',
                          }}
                        >
                          <p className="type-sm font-semibold" style={{ color: 'var(--ink)' }}>
                            Suggested review step
                          </p>
                          <p className="mt-1 type-body prose-measure" style={{ color: 'var(--ink)' }}>
                            {item.actionNote}
                          </p>
                          <p className="mt-3 type-sm tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                            Reference: {item.referenceCode} · Applies to: {item.impactArea}
                          </p>
                          {item.sourceUrl && (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1.5 type-sm font-bold hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              {item.authority === 'RBI' || item.authority === 'SEBI'
                                ? `Read official ${item.authority} release`
                                : `Read full ${item.authority} story`}
                              <ExternalLink size={14} strokeWidth={2} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-2 flex items-center lg:justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        aria-pressed={isSaved}
                        className="inline-flex items-center gap-1.5 type-sm font-semibold cursor-pointer"
                        style={{
                          background: 'transparent',
                          border: 0,
                          padding: '0.25rem 0',
                          color: isSaved ? 'var(--accent)' : 'var(--ink-muted)',
                        }}
                      >
                        <Bookmark size={16} strokeWidth={1.75} fill={isSaved ? 'currentColor' : 'none'} />
                        {isSaved ? 'Saved' : 'Save'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        className="inline-flex items-center justify-center p-1 cursor-pointer"
                        style={{ background: 'transparent', border: 0, color: 'var(--ink-muted)' }}
                      >
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Downloads & Investor Forms hub from Neev Wealth Creators */}
        <section className="mt-16 pt-12" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="max-w-[64ch]">
            <h3 className="type-heading" style={{ color: 'var(--ink)' }}>
              Investor downloads and forms
            </h3>
            <p className="mt-3 type-body" style={{ color: 'var(--ink-muted)' }}>
              Access KYC forms, pre-filled application documents, and portfolio downloads directly via your FundsIndia account.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {investorForms.map((form) => (
              <a
                key={form.label}
                href={form.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 transition-[border-color,background-color] duration-150"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--ink)',
                  borderRadius: '2px',
                }}
              >
                <span className="flex items-center gap-3 type-sm font-semibold">
                  <FileDown size={18} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                  {form.label}
                </span>
                <ExternalLink size={15} strokeWidth={1.75} style={{ color: 'var(--ink-muted)' }} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default NotificationsPage;
