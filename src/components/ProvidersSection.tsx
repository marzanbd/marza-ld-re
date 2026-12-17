import { PROVIDERS } from '../data/siteData';

export function ProvidersSection() {
  return (
    <section className="section-block section-providers" id="providers" aria-labelledby="providers-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="providers-heading">Five providers in one library</h2>
          <p className="lead section-lead">
            Switch channels from the top bar without leaving your place or juggling separate sites.
          </p>
        </div>

        <ul className="provider-rows">
          {PROVIDERS.map((provider, idx) => (
            <li key={provider.name} className="provider-row">
              <span className="provider-name">{provider.name}</span>
              <span className="provider-catalog">{provider.catalog}</span>
              <span className="provider-focus">
                <span className={`heat-tick heat-step-${idx + 1}`} aria-hidden="true" />
                {provider.focus}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
