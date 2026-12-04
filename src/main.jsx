import React from 'react';
import {createRoot} from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Work from './pages/Work';
import Contact from './pages/Contact';
import {studio} from './data/studio';
import './base.css';

const pages={'/':[Home,'Home'],'/work/':[Work,'Our Work'],'/contact/':[Contact,'Contact']};
const path=location.pathname.replace(/\/?$/,'/');
const [Page,title]=pages[path] || [NotFound,'Page not found'];
if (import.meta.env.DEV || !pages[path]) document.title=title+' | '+studio.name+' Print Studio';
createRoot(document.getElementById('root')).render(<><a className="skip" href="#main">Skip to content</a><Header path={path}/><main id="main"><Page/></main><Footer/></>);
