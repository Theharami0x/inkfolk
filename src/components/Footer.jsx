import React from 'react';
import Brand from './Brand';
import SocialLinks from './SocialLinks';
import {navigation} from './Header';
import {studio} from '../data/studio';
import './Footer.css';

export default function Footer(){
  return <footer><div className="frame footer-grid">
    <div><Brand/><p>Large-format print & signage<br/>{studio.city}</p></div>
    <div><h2>Explore</h2><nav aria-label="Footer navigation">{navigation.map(([label,url])=><a key={url} href={url}>{label}</a>)}</nav></div>
    <div><h2>{studio.facebook || studio.whatsapp ? 'Social' : 'Share the studio'}</h2><SocialLinks/></div>
  </div><div className="frame copyright">© {new Date().getFullYear()} {studio.name} Print Studio</div></footer>;
}
