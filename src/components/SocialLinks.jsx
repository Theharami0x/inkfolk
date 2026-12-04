import React from 'react';
import {studio} from '../data/studio';
import './SocialLinks.css';

export default function SocialLinks(){
  const url=encodeURIComponent(window.location.origin);
  const links=[
    {label:studio.facebook?'Facebook profile':'Share on Facebook',href:studio.facebook || 'https://www.facebook.com/sharer/sharer.php?u='+url, path:'M14 21v-8h3l.5-3H14V8c0-1 .4-1.6 1.6-1.6H18V3.6c-.8-.1-1.7-.2-2.5-.2-3 0-4.6 1.8-4.6 4.7V10H8v3h2.9v8z'},
    {label:studio.whatsapp?'Chat on WhatsApp':'Share on WhatsApp',href:studio.whatsapp || 'https://wa.me/?text='+url, path:'M4 20l1.2-4A8 8 0 1 1 8 19z M8.4 8.4q-.6 4.5 6.4 7.1l1.4-1.9-2.4-1.3-1 1q-2.2-1-3-3l.7-.8-1.1-2z'}
  ];
  links.push({
    label: studio.instagram ? 'Instagram profile' : 'Open Instagram',
    href: studio.instagram || 'https://www.instagram.com/',
    path: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17.5 6.5h.1'
  });
  return <div className="socials">{links.map(link=><a key={link.label} href={link.href} target="_blank" rel="noreferrer" title={link.label} aria-label={link.label}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={link.path} fill={link.label.includes('Facebook')?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
  </a>)}</div>;
}
