import { Check } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/siteData';

export function CompareSection() {
  return (
    <section className="section-block section-compare" id="compare" aria-labelledby="compare-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="compare-heading">One app instead of five tabs</h2>
          <p className="lead section-lead">
            Compare Marza Stream against MovieBox and separate streaming subscriptions.
          </p>
        </div>

        <div className="table-wrap">
          <table className="kiln-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col" className="col-primary">Marza Stream</th>
                <th scope="col">MovieBox App</th>
                <th scope="col">Other OTT platforms</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="col-name">{row.feature}</td>
                  <td className="col-primary">
                    <span className="cell-check">
                      <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>{row.marza}</span>
                    </span>
                  </td>
                  <td className="col-muted">{row.moviebox}</td>
                  <td className="col-muted">{row.otherOtt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="platform-specs">
          <div className="spec-item">
            <dt>Windows support</dt>
            <dd>Windows 10 and Windows 11, 64-bit desktop and laptop PCs</dd>
          </div>
          <div className="spec-item">
            <dt>Updates</dt>
            <dd>Automatic release checks with one-click updates inside the app</dd>
          </div>
          <div className="spec-item">
            <dt>Android</dt>
            <dd>Mobile version currently in development</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
