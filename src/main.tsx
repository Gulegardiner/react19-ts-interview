import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/assets/styles/reset.scss';
import '@/assets/styles/public.scss';
import '@/assets/styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
