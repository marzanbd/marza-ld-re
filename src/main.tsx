import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/page.css';
import { initFirebaseAnalytics } from './lib/firebase';
import { App } from './App';

void initFirebaseAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
