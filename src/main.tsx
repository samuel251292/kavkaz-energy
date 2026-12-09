import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/barlow-condensed/latin-600-italic.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/roboto-condensed/cyrillic-800-italic.css';
import '@fontsource/roboto-condensed/cyrillic-600-italic.css';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import '@fontsource-variable/manrope';
import './styles/index.css';
import './i18n';
import { prefersReducedMotion } from './lib/motion';
import App from './App';

if (!prefersReducedMotion()) document.documentElement.classList.add('motion-ok');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
