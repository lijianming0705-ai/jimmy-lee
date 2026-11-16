import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useFont } from '@react-three/drei';
import { helvetikerBoldUrl } from './assets/fonts/fonts';
import App from './App';
import './index.css';

useFont.preload(helvetikerBoldUrl);

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
