// src/content/core/docs-handler.ts
// Manejo de seleccion en Google Docs.
// Solo muestra el boton flotante; la captura via portapapeles ocurre
// unicamente si el usuario hace clic en una accion (sin borrar su portapapeles antes).

import { getDocsSelectionRect } from '../docs-canvas';
import { showFloatingMenu, hideFloatingMenu } from '../ui/modal';
import { SA_DEBUG } from '../selection';

function log(...args: unknown[]): void {
  if (SA_DEBUG) console.log('[SA:content]', ...args);
}

export function handleGoogleDocsSelection(
  x: number,
  y: number,
  dragDistance: number,
  clickCount = 1
): void {
  const rect = getDocsSelectionRect();

  if (!rect && dragDistance < 5 && clickCount < 2) {
    log('Docs: no se encontro overlay ni hubo arrastre -> ocultando menu');
    hideFloatingMenu();
    return;
  }

  const posX = rect ? rect.right || x : x;
  const posY = rect ? rect.bottom || y : y;

  log('Docs: mostrando menu flotante en pos', { posX, posY });

  showFloatingMenu({
    text: '',
    x: posX,
    y: posY,
    source: 'docs-canvas',
    editableTarget: { element: document.body, type: 'canvas-docs' },
  });
}