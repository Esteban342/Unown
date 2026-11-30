// src/content/core/mouse-handler.ts
// Escucha los eventos de mouse y decide que handler usar.

import { isEventFromOurUI } from '../ui/shadow';
import { IS_GOOGLE_DOCS } from '../docs-canvas';
import { SA_DEBUG } from '../selection';
import { handleGenericSelection } from './generic-handler';
import { handleGoogleDocsSelection } from './docs-handler';

function log(...args: unknown[]): void {
  if (SA_DEBUG) console.log('[SA:content]', ...args);
}

const SELECTION_READ_DELAY_MS = 150;

let mousedownPos = { x: 0, y: 0 };
let selectionTimer: number | null = null;

export function rememberMousedown(x: number, y: number): void {
  mousedownPos = { x, y };
}

export function onMouseUp(event: MouseEvent): void {
  if (isEventFromOurUI(event)) {
    log('mouseup ignorado: viene de nuestra propia UI');
    return;
  }

  if (selectionTimer !== null) {
    window.clearTimeout(selectionTimer);
    selectionTimer = null;
  }

  const { clientX, clientY, detail: clickCount } = event;
  const dragDistance = Math.hypot(clientX - mousedownPos.x, clientY - mousedownPos.y);

  selectionTimer = window.setTimeout(() => {
    selectionTimer = null;
    const immediateSelection = window.getSelection()?.toString().trim() || '';
    if (IS_GOOGLE_DOCS) {
      handleGoogleDocsSelection(clientX, clientY, dragDistance, clickCount);
    } else {
      handleGenericSelection(clientX, clientY, immediateSelection, dragDistance);
    }
  }, SELECTION_READ_DELAY_MS);
}