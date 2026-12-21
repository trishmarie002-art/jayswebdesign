import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// React Helmet supplies the same canonical for the current route after startup.
document.getElementById('initial-location-canonical')?.remove();
// Adopt the initial route metadata so Helmet replaces it instead of appending
// competing homepage title/description/social tags after client-side navigation.
document.querySelectorAll('head meta[name="description"], head meta[property="og:title"], head meta[property="og:description"], head meta[property="og:url"], head meta[property="twitter:title"], head meta[property="twitter:description"], head meta[property="twitter:url"]').forEach(tag => tag.setAttribute('data-rh', 'true'));
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
