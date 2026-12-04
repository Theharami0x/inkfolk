import React, {useLayoutEffect, useRef, useState} from 'react';
import './WorkGrid.css';

export default function WorkGrid({items}) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useLayoutEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  function closeDetails() {
    dialog.current.close();
  }

  return (
    <>
      <div className="work-grid">
        {items.map(item => (
          <article key={item.id}>
            <h3>
              <button className="work-card" aria-haspopup="dialog" onClick={() => setSelected(item)}>
                <span className="work-image">
                  <img src={'/images/portfolio/' + item.id + '.webp'} alt="" loading="lazy"/>
                </span>
                <span className="work-name">{item.title}</span>
              </button>
            </h3>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="work-dialog" aria-labelledby="detail-title"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === dialog.current) closeDetails(); }}>
        {selected && (
          <div className="detail-inner">
            <button className="detail-close" onClick={closeDetails} aria-label="Close details">×</button>
            <img className="detail-image" src={'/images/portfolio/' + selected.id + '.webp'} alt={selected.title + ' print sample'}/>
            <div className="detail-copy">
              <p className="work-type">{selected.group}</p>
              <h2 id="detail-title">{selected.title}</h2>
              <p>{selected.detail}</p>
              <dl><dt>Details for a quote</dt><dd>{selected.quoteDetails}</dd>
                <dt>Pricing</dt><dd>{selected.pricing}</dd></dl>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
