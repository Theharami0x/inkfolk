import React from 'react';
import './PrintProcess.css';

const steps = [
  ['Share your brief', 'Tell us what you’re printing, the size, the quantity and when you need it.'],
  ['Confirm the details', 'Review the artwork, material, finish and final quote with the studio.'],
  ['Go to print', 'Once you approve the details, we can start printing your order.']
];

export default function PrintProcess() {
  return (
    <section className="print-process" aria-labelledby="process-title">
      <div className="frame process-layout">
        <img src="/images/print-process.webp" alt="A wide-format printer feeding a coral flex banner through its rollers" loading="lazy" />
        <div>
          <h2 id="process-title">How we <em>print.</em></h2>
          <ol>
            {steps.map(([title, detail]) => (
              <li key={title}><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
