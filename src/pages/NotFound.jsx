import React from 'react';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="frame missing-page">
      <p className="kicker">404</p>
      <h1 className="page-title">Page not <em>found.</em></h1>
      <p>This link may be out of date. You can browse our print services from the home page.</p>
      <a className="button" href="/">Go to Home</a>
    </section>
  );
}
