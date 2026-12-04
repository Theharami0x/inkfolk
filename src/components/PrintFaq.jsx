import React from 'react';
import './PrintFaq.css';

const questions = [
  ['What if I don’t know the banner size?', 'Send a photo of the spot and a rough measurement. The studio can help you choose a size before preparing the quote.'],
  ['Can I send my artwork on WhatsApp?', 'Yes. Open the studio chat and attach your original artwork as a document. A print-ready PDF is ideal if you have one.'],
  ['What determines the final price?', 'For banners, the main factors are printed area, material and finishing. For cards and paper prints, size, paper and number of copies shape the quote.']
];

export default function PrintFaq() {
  return (
    <section className="frame print-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Before you <em>print.</em></h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <a className="button" href="/contact/#enquiry">Get a quote</a>
      </div>
    </section>
  );
}
