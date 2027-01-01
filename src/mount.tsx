import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

/** Built pages arrive with their markup, so React attaches to it. In `npm run dev` the page is empty. */
export function mount(page: ReactNode) {
  const root = document.getElementById('root');
  if (!root) return;
  if (root.firstElementChild) hydrateRoot(root, page);
  else createRoot(root).render(page);
}
