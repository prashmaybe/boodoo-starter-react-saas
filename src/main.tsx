import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'boodoo/css';
import 'haticons/dist/css/haticons.min.css';
import './saas.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
