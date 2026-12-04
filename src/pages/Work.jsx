import React from 'react';
import WorkGrid from '../components/WorkGrid';
import {services} from '../data/studio';
import './Work.css';

export default function Work() {
  return (
    <section className="frame page-body portfolio">
      <p className="kicker"><i/> OUR WORK</p>
      <h1 className="page-title">The print <em>portfolio.</em></h1>
      <p className="intro">From wedding invitations and photo IDs to printed shop signs, select a sample to see its print details.</p>
      <WorkGrid items={services}/>
    </section>
  );
}
