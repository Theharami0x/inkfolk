import React, {useState} from 'react';
import {services,studio} from '../data/studio';
import './Contact.css';

const projectLimit = 1000;

export default function Contact(){
  const [length, setLength] = useState(0);
  const selected=new URLSearchParams(location.search).get('service');
  const address=[studio.street,studio.city].filter(Boolean).join(', ');
  const locationQuery=encodeURIComponent(address);
  function prepare(event){
    event.preventDefault();
    const values=new FormData(event.currentTarget);
    const details = values.get('project').trim();
    if (!details) {
      const projectField = event.currentTarget.elements.project;
      projectField.setCustomValidity('Please enter your project details.');
      projectField.reportValidity();
      return;
    }
    const brief=['Print enquiry for '+studio.name, 'Service: '+values.get('service'), 'Project: '+details].join('\n\n');
    window.location.assign(studio.whatsapp + '?text=' + encodeURIComponent(brief));
  }
  return <section className="frame page-body"><p className="kicker"><i/> CONTACT</p>
    <h1 className="page-title">Let’s talk <em>print.</em></h1>
    <div className="contact-grid"><div className="location-block"><h2>Studio location</h2><p>{address}</p>
      <p><strong>Mobile</strong><br/>{studio.phone?<a href={'tel:'+studio.phone}>{studio.phone}</a>:'Number to be confirmed'}</p>
      <a className="button direct-chat" href={studio.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      <iframe title={'Google Map of '+address} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" src={'https://maps.google.com/maps?q='+locationQuery+'&z=13&output=embed'}/>
      <a className="text-link" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query='+locationQuery}>Open Google Maps</a>
    </div>
    <form id="enquiry" onSubmit={prepare}><h2>Your print brief</h2>
      <p>Include your size, quantity and deadline. WhatsApp will open the studio chat with your enquiry ready to send.</p>
      <label htmlFor="service">Print service</label><select id="service" name="service" defaultValue={services.find(item=>item.id===selected)?.title || services[0].title}>{services.map(item=><option key={item.id}>{item.title}</option>)}</select>
      <label htmlFor="project">Project details</label><textarea required id="project" name="project" rows="5" maxLength={projectLimit} aria-describedby="project-count" onInput={event => {
        event.currentTarget.setCustomValidity('');
        setLength(event.currentTarget.value.length);
      }} placeholder="For example, two 6 × 3 ft outdoor banners for a shop opening"/>
      <small id="project-count">{length} / {projectLimit} characters</small>
      <button className="button" type="submit">Continue to WhatsApp</button>
    </form></div></section>;
}
