import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app/App';
import './global.css';
import '@/app/web.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Web application root element is missing.');

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
