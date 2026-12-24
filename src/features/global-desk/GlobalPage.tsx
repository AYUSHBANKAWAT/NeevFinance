import { useState } from 'react';
import { GlobalHorizonVisual } from '../../shared/ui/ArchitecturalVisual';
import type { RoutePath } from '../../shared/types/routes';
import { nriGuides } from './data';

export function GlobalPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const [activeId, setActiveId] = useState(nriGuides[0].id);
  const current = nriGuides.find((g) => g.id === activeId) ?? nriGuides[0];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % nriGuides.length
          : (idx - 1 + nriGuides.length) % nriGuides.length;
      const nextId = nriGuides[nextIdx].id;
      setActiveId(nextId);
      document.getElementById(`global-tab-${nextId}`)?.focus();
    }
  };

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              Global India and NRI wealth desk
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Reference frameworks for non-resident Indians, overseas citizens, and global families participating in India across public equities, funds, fixed income, and GIFT City vehicles.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-primary"
              >
                Reach the global desk
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <GlobalHorizonVisual />
          </div>
        </div>

        <section className="mt-20">
          <div role="tablist" aria-label="Cross-border topics" className="tablist-scroller">
            {nriGuides.map((guide, idx) => (
              <button
                key={guide.id}
                id={`global-tab-${guide.id}`}
                type="button"
                role="tab"
                aria-selected={activeId === guide.id}
                tabIndex={activeId === guide.id ? 0 : -1}
                onClick={() => setActiveId(guide.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="tab-btn"
              >
                {guide.title}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`global-tab-${current.id}`}
            className="mt-8 p-6 sm:p-10"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
              {current.title}
            </h2>
            <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              {current.summary}
            </p>
            <ul className="mt-6 flex flex-col gap-3 pl-5 type-body prose-measure" style={{ color: 'var(--ink)' }}>
              {current.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-20">
          <h2 id="nri-account-caption" className="type-heading" style={{ color: 'var(--ink)' }}>
            Account comparison for non-resident investors
          </h2>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="nri-account-caption"
            className="table-wrapper mt-8"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <table className="wealth-table">
              <thead>
                <tr>
                  <th scope="col">Account type</th>
                  <th scope="col">Income source</th>
                  <th scope="col">Repatriation</th>
                  <th scope="col">Indian tax treatment</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">NRE account</th>
                  <td data-label="Income source">Overseas earnings remitted to India</td>
                  <td data-label="Repatriation">Freely repatriable (principal and interest)</td>
                  <td data-label="Indian tax treatment">Interest generally tax-exempt in India</td>
                </tr>
                <tr>
                  <th scope="row">NRO account</th>
                  <td data-label="Income source">Indian income (rent, dividends, pension)</td>
                  <td data-label="Repatriation">Up to prescribed annual cap with documentation</td>
                  <td data-label="Indian tax treatment">Interest taxable with applicable TDS</td>
                </tr>
                <tr>
                  <th scope="row">PIS / Demat</th>
                  <td data-label="Income source">Linked to NRE or NRO bank account</td>
                  <td data-label="Repatriation">Follows underlying NRE or NRO status</td>
                  <td data-label="Indian tax treatment">Standard equity capital gains and TDS rules</td>
                </tr>
                <tr>
                  <th scope="row">GIFT City / IFSC</th>
                  <td data-label="Income source">Foreign currency funds and investments</td>
                  <td data-label="Repatriation">USD-denominated flexible structures</td>
                  <td data-label="Indian tax treatment">Governed by IFSCA-specific tax provisions</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default GlobalPage;
