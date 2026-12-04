import React from 'react';
import PrintProcess from '../components/PrintProcess';
import PrintFaq from '../components/PrintFaq';
import Hero from '../components/Hero';
import WorkGrid from '../components/WorkGrid';
import {services} from '../data/studio';
import './Home.css';

export default function Home() {
  return <><Hero/><div className="print-strip"><div className="frame strip-inner">
    {['Flex printing','Wedding invitations','Business cards','ID cards & lanyards'].map(name=><span key={name}><b aria-hidden="true">✳</b>{name}</span>)}
  </div></div>
  <section className="frame home-services"><p className="kicker"><i/> WHAT WE PRINT</p>
    <div className="section-head"><h2>Print for every <em>surface.</em></h2><a className="text-link" href="/work/">View all work</a></div>
    <WorkGrid items={services.slice(0,6)}/>
  </section>
  <PrintProcess/>
  <PrintFaq/>
  </>;
}
