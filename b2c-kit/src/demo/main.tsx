import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@alfalab/core-components-vars/bundle/click.css';
import '@alfalab/core-components-themes/click.css';
import '../channel-theme/b2c-tokens.css';
import { DemoApp } from './demo-app';
import './demo.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Demo root is missing');
}

createRoot(rootElement).render(
  <StrictMode>
    <DemoApp />
  </StrictMode>,
);
