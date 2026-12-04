import React from 'react';
import './Hero.css';

export default function Hero() {
  return <section className="hero">
    <picture className="hero-media"><source media="(max-width:650px)" srcSet="/images/hero-mobile.webp"/><img className="hero-photo" src="/images/hero.webp" alt="Coral campaign poster displayed outdoors in a sunlit architectural courtyard" fetchPriority="high"/></picture>
    <div className="frame hero-text">
      <p className="kicker"><i/> LARGE-FORMAT PRINT STUDIO</p>
      <h1>Big ideas.<br/><em>Bold prints.</em></h1>
      <p className="hero-copy">From shopfronts to city streets, we turn your artwork into banners, signs and displays that stand out.</p>
      <div className="hero-actions"><a className="button" href="/work/">Explore our work</a><a className="hero-link" href="/contact/#enquiry">Start a project</a></div>
    </div>
  </section>;
}
