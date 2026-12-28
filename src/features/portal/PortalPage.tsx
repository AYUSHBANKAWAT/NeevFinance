import { useState } from 'react';
import { ExternalLink, Eye, Lock, LogOut } from 'lucide-react';
import { envConfig } from '../../shared/config/env';
import { siteConfig } from '../../shared/config/siteConfig';
import { portalAllocationData, portalHoldingsPreview, portalRecentNotices } from './data';

export function PortalPage() {
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!envConfig.enableDemoPortal) {
    return (
      <div className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
                Client portal sign in
              </h2>
              <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                Existing FundzBazar investors can sign in directly on the official partner portal to track live mutual fund, SIP, and insurance portfolios.
              </p>

              <div className="mt-7">
                <a
                  href={siteConfig.fundzBazarLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  FundzBazar client sign in
                  <ExternalLink size={16} strokeWidth={2} />
                </a>
              </div>
            </div>

            <div
              className="lg:col-span-5 p-6 sm:p-8"
              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-2 type-body font-bold" style={{ color: 'var(--ink)' }}>
                <Lock size={18} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                <span>Official partner authentication</span>
              </div>
              <p className="mt-3 type-sm" style={{ color: 'var(--ink-muted)' }}>
                For your security, this site never collects portal passwords. All sign-ins happen directly on fundzbazar.com.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5 pl-5 type-sm" style={{ color: 'var(--ink)' }}>
                <li>Real-time mutual fund, SIP, and insurance visibility</li>
                <li>Consolidated holdings and capital gains statements</li>
                <li>Web and mobile access via Prudent FundzBazar</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!previewOpen) {
    return (
      <div className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
                Client login and dashboard preview
              </h2>
              <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
                Existing FundzBazar investors can sign in directly below to track live mutual fund and insurance portfolios. In development mode, you can also open the read-only sample dashboard to preview consolidated reporting.
              </p>

              <div className="mt-7">
                <a
                  href={siteConfig.fundzBazarLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  FundzBazar client sign in
                  <ExternalLink size={16} strokeWidth={2} />
                </a>
              </div>

              <ul className="mt-8 flex flex-col gap-3 pl-5 type-body prose-measure" style={{ color: 'var(--ink)' }}>
                <li>Real-time mutual fund, SIP, and insurance portfolio visibility</li>
                <li>Consolidated asset allocation across equity, debt, alternatives, and gold</li>
                <li>Latest RBI, SEBI, and tax reminders surfaced beside portfolio data</li>
              </ul>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div
                className="p-6 sm:p-8"
                style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 type-body font-bold" style={{ color: 'var(--ink)' }}>
                    <Eye size={18} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                    <span>Read-only demo preview</span>
                  </div>
                  <span
                    className="type-sm font-semibold px-2 py-0.5"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      border: '1px solid var(--border)',
                      color: 'var(--accent)',
                      borderRadius: '2px',
                    }}
                  >
                    DEV
                  </span>
                </div>
                <p className="mt-3 type-sm" style={{ color: 'var(--ink-muted)' }}>
                  Inspect an illustrative family office reporting dashboard using sample data. No login or credentials are collected.
                </p>

                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="btn-primary mt-6 w-full"
                >
                  Open illustrative dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-6"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div>
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Sample family office portfolio
            </h2>
            <p className="mt-2 type-sm tabular-nums" style={{ color: 'var(--ink-muted)' }}>
              Read-only illustration · Account reference DEMO-NWC-2026
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 type-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--ink)',
              borderRadius: '2px',
            }}
          >
            <LogOut size={15} strokeWidth={1.75} />
            Exit preview
          </button>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div>
            <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
              Consolidated valuation
            </p>
            <p className="type-heading tabular-nums mt-1" style={{ color: 'var(--surface-ink)' }}>
              INR 40.00 Cr
            </p>
          </div>
          <div>
            <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
              Blended 1-year return (illustrative)
            </p>
            <p className="type-heading tabular-nums mt-1" style={{ color: 'var(--accent)' }}>
              +10.4%
            </p>
          </div>
          <div>
            <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
              Active asset sleeves
            </p>
            <p className="type-heading tabular-nums mt-1" style={{ color: 'var(--ink)' }}>
              4 sleeves
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
              Allocation versus benchmark
            </h3>
            <div className="mt-6 flex flex-col gap-6">
              {portalAllocationData.map((item) => (
                <div key={item.sleeve}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 type-sm">
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {item.sleeve}
                    </span>
                    <span className="tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {item.value} ({item.weight}%) · Portfolio {item.change} vs Benchmark {item.benchmark}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full" style={{ backgroundColor: 'var(--surface)' }}>
                    <div
                      className="h-full"
                      style={{ width: `${item.weight}%`, backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
            <h3 className="type-body font-bold" style={{ color: 'var(--ink)' }}>
              Recent India notices to review
            </h3>
            <ul className="mt-5 flex flex-col divide-y list-none p-0 m-0" style={{ borderColor: 'var(--border)' }}>
              {portalRecentNotices.map((notice) => (
                <li key={notice.id} className="py-4" style={{ borderColor: 'var(--border)' }}>
                  <p className="type-sm tabular-nums" style={{ color: 'var(--accent)' }}>
                    {notice.date} · {notice.authority}
                  </p>
                  <p className="mt-1 type-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {notice.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="mt-16">
          <h3 id="holdings-table-caption" className="type-body font-bold" style={{ color: 'var(--ink)' }}>
            Illustrative holdings register
          </h3>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="holdings-table-caption"
            className="table-wrapper mt-5"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <table className="wealth-table">
              <thead>
                <tr>
                  <th scope="col">Instrument</th>
                  <th scope="col">Category</th>
                  <th scope="col">Weight</th>
                  <th scope="col">Valuation</th>
                  <th scope="col">Indicative XIRR</th>
                </tr>
              </thead>
              <tbody>
                {portalHoldingsPreview.map((row) => (
                  <tr key={row.instrument}>
                    <th scope="row">{row.instrument}</th>
                    <td data-label="Category">{row.category}</td>
                    <td data-label="Weight" className="tabular-nums">{row.weight}</td>
                    <td data-label="Valuation" className="tabular-nums">{row.valuation}</td>
                    <td data-label="Indicative XIRR" className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
                      {row.xirr}
                    </td>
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

export default PortalPage;
