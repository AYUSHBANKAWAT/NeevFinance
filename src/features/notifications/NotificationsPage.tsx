import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  FileDown,
} from 'lucide-react';
import { envConfig } from '../../shared/config/env';
import { investorForms } from '../../shared/config/siteConfig';
import { notificationCategories, type FinanceNotification, type NotificationCategory } from './data';
import { fetchNotifications, NOTIFICATIONS_PER_PAGE, paginateItems } from './feedService';

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function NotificationsPage() {
  const [items, setItems] = useState<FinanceNotification[]>([]);
  const [feedSource, setFeedSource] = useState<'demo' | 'live'>('demo');
  const [category, setCategory] = useState<NotificationCategory>('all');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetchNotifications().then((result) => {
      if (!active) return;
      setItems(result.items);
      setFeedSource(result.source);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setPage(1);
  }, [category, query, sortOrder]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authority.toLowerCase().includes(q) ||
        item.impactArea.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    return [...list].sort((a, b) =>
      sortOrder === 'oldest'
        ? a.sortDate.localeCompare(b.sortDate)
        : b.sortDate.localeCompare(a.sortDate)
    );
  }, [items, category, query, sortOrder]);

  const pagination = useMemo(
    () => paginateItems(filtered, page, NOTIFICATIONS_PER_PAGE),
    [filtered, page]
  );

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), pagination.totalPages);
    setPage(clamped);
    const rect = listRef.current?.getBoundingClientRect();
    if (rect && rect.top < 110) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      listRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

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
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[72ch]">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            India and finance notifications
          </h2>
          <p className="mt-2 type-sm sm:type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Read-only log of RBI updates, SEBI circulars, Union Budget and tax checkpoints, AMFI reminders, and FEMA/NRI guidance.
            {feedSource === 'demo'
              ? envConfig.isDev
                ? ' Showing illustrative reference entries (live feeds load via /api/notifications).'
                : ' Showing reference regulatory entries.'
              : ' Live updates fetched from SEBI, Economic Times Markets, LiveMint, and RBI RSS feeds.'}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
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

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <label htmlFor="notif-search" className="sr-only">
              Search notifications
            </label>
            <input
              id="notif-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search circulars or authority"
              className="w-full sm:w-56 px-3 py-2 type-sm"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink)',
                borderRadius: '2px',
              }}
            />

            <label htmlFor="notif-sort" className="sr-only">
              Sort notifications
            </label>
            <select
              id="notif-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
              className="px-3 py-2 type-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink)',
                borderRadius: '2px',
              }}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        <div
          ref={listRef}
          role="tabpanel"
          aria-labelledby={`notif-tab-${category}`}
          className="mt-5 scroll-mt-28"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {pagination.pageItems.length === 0 ? (
            <p className="py-8 type-sm sm:type-body" style={{ color: 'var(--ink-muted)' }}>
              No notifications match the current selection.
            </p>
          ) : (
            pagination.pageItems.map((item) => {
              const isExpanded = expandedId === item.id;

              return (
                <article
                  key={item.id}
                  className="py-3.5 sm:py-4"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div className="grid grid-cols-1 gap-1.5 lg:grid-cols-12 lg:gap-4 items-start">
                    <div className="lg:col-span-2 flex items-center gap-2 lg:block">
                      <p className="text-xs sm:text-sm font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
                        {item.date}
                      </p>
                      <span className="lg:hidden text-xs" aria-hidden="true" style={{ color: 'var(--ink-subtle)' }}>
                        ·
                      </span>
                      <p className="lg:mt-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                        {item.authority}
                      </p>
                    </div>

                    <div className="lg:col-span-9">
                      <h3 className="type-sm sm:text-[0.95rem] font-bold leading-snug" style={{ color: 'var(--ink)' }}>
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
                      <p
                        className={`mt-1 type-sm ${isExpanded ? '' : 'line-clamp-1'}`}
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <div
                          className="mt-3 p-3.5"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderLeft: '2px solid var(--accent)',
                          }}
                        >
                          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink)' }}>
                            Suggested review step
                          </p>
                          <p className="mt-1 type-sm prose-measure" style={{ color: 'var(--ink)' }}>
                            {item.actionNote}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                              Reference: {item.referenceCode} · Applies to: {item.impactArea}
                            </p>
                            {item.sourceUrl && (
                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                                style={{ color: 'var(--accent)' }}
                              >
                                {item.authority === 'RBI' || item.authority === 'SEBI'
                                  ? `Read official ${item.authority} release`
                                  : `Read full ${item.authority} story`}
                                <ExternalLink size={13} strokeWidth={2} />
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-1 flex items-center lg:justify-end">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        className="inline-flex items-center justify-center p-1 cursor-pointer"
                        style={{ background: 'transparent', border: 0, color: 'var(--ink-muted)' }}
                      >
                        {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {pagination.totalItems > 0 && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="type-sm tabular-nums" style={{ color: 'var(--ink-muted)' }} aria-live="polite">
              Showing {pagination.startIndex}–{pagination.endIndex} of {pagination.totalItems}{' '}
              {pagination.totalItems === 1 ? 'notification' : 'notifications'}
            </p>

            {pagination.totalPages > 1 && (
              <nav aria-label="Notifications pagination" className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 type-sm font-semibold rounded-md cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                >
                  <ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
                  Prev
                </button>

                {getPageNumbers(pagination.currentPage, pagination.totalPages).map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      aria-hidden="true"
                      className="px-2 type-sm"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => handlePageChange(entry)}
                      aria-label={`Page ${entry}`}
                      aria-current={entry === pagination.currentPage ? 'page' : undefined}
                      className="min-w-[2.15rem] px-2.5 py-1.5 type-sm font-semibold tabular-nums rounded-md cursor-pointer transition-colors duration-150"
                      style={
                        entry === pagination.currentPage
                          ? {
                              backgroundColor: 'var(--accent)',
                              border: '1px solid var(--accent)',
                              color: '#ffffff',
                            }
                          : {
                              backgroundColor: 'var(--surface)',
                              border: '1px solid var(--border)',
                              color: 'var(--ink)',
                            }
                      }
                    >
                      {entry}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage >= pagination.totalPages}
                  className="inline-flex items-center gap-1 px-3 py-1.5 type-sm font-semibold rounded-md cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                >
                  Next
                  <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>
        )}

        {/* Downloads & Investor Forms hub */}
        <section
          className="mt-8 pt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="max-w-[52ch]">
            <h3 className="text-base sm:text-lg font-extrabold" style={{ color: 'var(--ink)' }}>
              Investor downloads and forms
            </h3>
            <p className="mt-1 type-sm" style={{ color: 'var(--ink-muted)' }}>
              KYC forms, application documents, and portfolio downloads via your FundsIndia account.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {investorForms.map((form) => (
              <a
                key={form.label}
                href={form.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-3.5 py-2.5 transition-[border-color,background-color] duration-150"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--ink)',
                  borderRadius: '2px',
                }}
              >
                <FileDown size={16} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                <span className="type-sm font-semibold">{form.label}</span>
                <ExternalLink size={14} strokeWidth={1.75} style={{ color: 'var(--ink-muted)' }} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default NotificationsPage;
