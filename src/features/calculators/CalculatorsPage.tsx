import type { SectionId } from '../../shared/types/routes';
import { CalculatorWorkbench } from './CalculatorWorkbench';
import { TestimonialsSection } from './TestimonialsSection';

export function CalculatorsPage({ onNavigate }: { onNavigate?: (section: SectionId) => void }) {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-[66ch]">
          <h2 className="type-heading" style={{ color: 'var(--ink)' }}>
            Interactive planning calculators
          </h2>
          <p className="mt-4 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Test monthly investing, annual step-ups, systematic withdrawals, and inflation-adjusted retirement targets before reviewing allocations with an advisor.
          </p>
        </div>

        <div className="mt-10">
          <CalculatorWorkbench />
        </div>

        <section className="mt-20">
          <h2 id="calc-notes-caption" className="type-heading" style={{ color: 'var(--ink)' }}>
            Assumptions and interpretation notes
          </h2>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="calc-notes-caption"
            className="table-wrapper mt-8"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <table className="wealth-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Core formula</th>
                  <th scope="col">Key limitation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">SIP</th>
                  <td data-label="Core formula">Monthly compounding of equal contributions</td>
                  <td data-label="Key limitation">Does not model market sequence volatility or taxes</td>
                </tr>
                <tr>
                  <th scope="row">Step-up SIP</th>
                  <td data-label="Core formula">Annual percentage escalation applied each 12-month cycle</td>
                  <td data-label="Key limitation">Assumes income growth sustains higher yearly contributions</td>
                </tr>
                <tr>
                  <th scope="row">SWP</th>
                  <td data-label="Core formula">Monthly return accrual less fixed cash-flow withdrawal</td>
                  <td data-label="Key limitation">Ignores tax drag on realized gains during drawdowns</td>
                </tr>
                <tr>
                  <th scope="row">Retirement</th>
                  <td data-label="Core formula">Inflates monthly expense to target age using a 25x corpus heuristic</td>
                  <td data-label="Key limitation">Actual post-retirement draw depends on healthcare and longevity</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <TestimonialsSection onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export default CalculatorsPage;
