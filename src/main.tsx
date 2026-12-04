import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import Photography from './pages/Photography.tsx';
import { initTracking } from './lib/track';
import Paused from './pages/Paused.tsx';

// Set to false to bring the portfolio back.
const SITE_PAUSED = false;
import './index.css';

const Tracker = lazy(() => import('./pages/Tracker.tsx'));

const path = initTracking();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {path === '/tracker' ? (
      <Suspense fallback={null}>
        <Tracker />
      </Suspense>
    ) : SITE_PAUSED ? (
      <Paused />
    ) : path === '/photography' ? (
      <Photography />
    ) : (
      <App />
    )}
  </StrictMode>
);
