import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="section-block section-faq" id="faq" aria-labelledby="faq-heading">
      <div className="container faq-grid">
        <div className="faq-head">
          <h2 id="faq-heading">Common questions</h2>
          <p className="lead section-lead">
            Installing on Windows, offline downloads, audio tracks, and Android plans.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-row${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <Plus size={18} strokeWidth={1.8} className="faq-icon" aria-hidden="true" />
                </button>
                <div className="faq-body" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
