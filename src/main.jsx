import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/sections.css';
import App from './App.jsx';

const pagesRoute = new URLSearchParams(window.location.search).get('__gh_pages_path');
if (pagesRoute) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const routePath = pagesRoute.startsWith('/') ? pagesRoute : `/${pagesRoute}`;
  window.history.replaceState(null, '', `${basePath}${routePath}`);
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
