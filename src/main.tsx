import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyBrandTheme } from '@/config/theme';
import App from './App';
import './styles/index.css';

applyBrandTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
