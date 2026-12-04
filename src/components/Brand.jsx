import React from 'react';
import {studio} from '../data/studio';
import './Brand.css';

export default function Brand() {
  return <a className="brand" href="/" aria-label={studio.name + ' home'}>
    <svg viewBox="0 0 46 42" fill="currentColor" aria-hidden="true">
      <path d="M1 31 16 3h8L9 31zm5 8L25 3h8L14 39zm11 0L36 3h8L25 39z"/>
    </svg>
    <span>{studio.name.toLowerCase()}<b>.</b></span>
  </a>;
}
