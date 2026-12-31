import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { App } from './App';
import { applyDesign } from './design/siteDesign';

applyDesign();

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Inside a frame, the editor may be showing this page as a live preview.
if (window.parent !== window) void import('./cmsPreview').then(({ startPreview }) => startPreview(root));
