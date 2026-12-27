import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BottomSheet } from '@alfalab/core-components/bottom-sheet';
import { ScreenHeader, SheetHeader } from '@local/b2c-kit';
import '@alfalab/core-components-vars/bundle/click.css';
import '@alfalab/core-components-themes/click.css';
import '@local/b2c-kit/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Consumer root is missing');
}

createRoot(rootElement).render(
  <StrictMode>
    <ScreenHeader title="Подключение" subtitle="B2C kit" />
    <BottomSheet open={false} onClose={() => undefined} hasCloser={false}>
      <SheetHeader title="Платёж" onClose={() => undefined} />
    </BottomSheet>
  </StrictMode>,
);
