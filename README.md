<div align="center"> 
  <img src="icons/icon128.png" width="72" alt="Unown logo" />    
  <h1>Unown</h1>
  <p>Extensión de Chrome / Edge (Manifest V3) para <strong>humanizar, parafrasear y corregir texto</strong> en cualquier página web usando múltiples proveedores de IA con respaldo automático.</p>
</div>

---

## Características principales

- **Tres modos de escritura:**
  - **Humanizar:** Reescribe el texto para que suene natural y fluido.
  - **Parafrasear:** Reformula manteniendo el significado en 5 tonos (*Estándar, Formal, Académico, Sencillo y Creativo*).
  - **Corregir:** Corrige ortografía, puntuación y gramática con **diff local interactivo** para aplicar o desmarcar cada cambio individualmente.
- **Multi-IA con respaldo automático (Auto-Fallback):** Configura varias API Keys en orden de prioridad (**Principal**, **Respaldo 1**, etc.). Si la IA principal falla o alcanza su límite de cuota (`429`), la extensión salta automáticamente a la siguiente sin interrumpir tu trabajo.
- **Compatible con 6 proveedores:** Groq, Google Gemini, OpenRouter, Mistral, OpenAI y DeepSeek (incluyendo múltiples claves del mismo proveedor).
- **Tema adaptable:** Detecta automáticamente si la página web es clara u oscura y adapta la interfaz dentro de un **Shadow DOM** aislado.
- **Reemplazo directo y menú contextual:** Reemplaza el texto directamente en inputs, textareas, `contenteditable` y Google Docs, o ábrelo desde el clic derecho.

## Estado del proyecto

La extensión funciona correctamente en:

- Wikipedia y webs con DOM estándar.
- Google Docs (soporte para selección por arrastre, doble clic y triple clic; captura solo al ejecutar una acción y reemplazo asistido por `chrome.debugger`).
- Notion, Canva y Figma (interfaz).
- ChatGPT Web.

Plataformas no soportadas por limitaciones del navegador o del sitio:

- Gemini Web (política estricta de CSP).
- DeepSeek (shadow DOM cerrado).
- Figma canvas (texto renderizado como imagen).

## Estructura del proyecto

```text
icons/
├── icon16.png
├── icon48.png
└── icon128.png
src/
├── background/
│   ├── index.ts                  Punto de entrada del service worker
│   ├── context-menu.ts           Menú del clic derecho
│   └── docs-paste.ts             chrome.debugger para pegar en Docs (Ctrl/Cmd+V)
├── content/
│   ├── index.ts                  Punto de entrada del content script
│   ├── core/
│   │   ├── init.ts               Listeners globales
│   │   ├── mouse-handler.ts      Eventos de mouse (arrastre, doble/triple clic)
│   │   ├── generic-handler.ts    Selección en webs normales
│   │   ├── docs-handler.ts       Selección en Google Docs
│   │   └── selection-helpers.ts  Helpers de extracción y campos editables
│   ├── docs-canvas/
│   │   ├── index.ts              API pública de Docs
│   │   ├── constants.ts          Constantes de Docs
│   │   ├── clipboard.ts          Captura vía portapapeles
│   │   ├── selection-rect.ts     Rectángulo de selección
│   │   └── validators.ts         Detección de IDs internos
│   ├── replacer/
│   │   ├── index.ts              API pública de reemplazo
│   │   ├── types.ts              Tipos de resultado
│   │   ├── toast.ts              Aviso flotante
│   │   ├── docs.ts               Reemplazo en Docs
│   │   └── standard.ts           Reemplazo en inputs y contenteditable
│   ├── ui/
│   │   ├── shadow.ts             Shadow host aislado
│   │   ├── components.ts         Spinner, errores y aviso de texto largo
│   │   └── modal/
│   │       ├── index.ts          Orquestador del modal
│   │       ├── types.ts          Tipos del modal
│   │       ├── state.ts          Estado compartido
│   │       ├── styles.ts         CSS del menú y modal
│   │       ├── theme.ts          Detección automática de tema claro/oscuro
│   │       ├── floating-menu.ts  Botón circular expandible
│   │       ├── modal-html.ts     Estructura HTML
│   │       ├── modal-drag.ts     Arrastre del modal
│   │       ├── modal-click-outside.ts Cierre al clic fuera o con Escape
│   │       ├── rewrite-mode.ts   Humanizar y Parafrasear
│   │       └── grammar-mode.ts   Corregir con diff local
│   ├── selection.ts              Lectura de selección con shadow DOM
│   └── types.ts                  Tipos compartidos
├── popup/
│   ├── index.html                Interfaz de configuración Multi-IA
│   ├── popup.ts                  Lógica de claves y prioridad (Drag & Drop)
│   └── style.css                 Estilos del popup
└── services/
    ├── cache.ts                  Caché persistente en chrome.storage.local
    ├── providers.ts              Registro y prioridades de proveedores IA
    └── groq/
        ├── index.ts              API pública del cliente IA
        ├── client.ts             Cliente SSE multi-proveedor con auto-fallback
        ├── prompts.ts            Prompts y temperaturas por modo
        ├── humanize.ts           Humanizar y Parafrasear
        └── grammar.ts            Corrección ortográfica y gramatical
```

## Inicio rápido

### Requisitos

- **Node.js 20.19 o superior** (recomendado **Node.js 22+**) con npm.
- **Chrome o Edge**, versión 110 o superior.
- Al menos una API Key (se recomienda **Groq** como principal y **OpenRouter** o **Google Gemini** como respaldo gratuito).

### Instalar y compilar

```bash
git clone https://github.com/Esteban342/smart-grammar-assistant.git
cd smart-grammar-assistant
npm install
npm run build
```

*(El build genera `dist/` en dos pasos: popup/background con `vite.config.ts` y content script autocontenido IIFE con `vite.content.config.ts`).*

### Cargar en el navegador

1. Abrir `chrome://extensions/` o `edge://extensions/`.
2. Activar el **Modo de desarrollador**.
3. Pulsar **"Cargar descomprimida"** y seleccionar la carpeta `dist/`.

### Configurar tus APIs

1. Hacer clic en el icono de **Unown** en la barra del navegador.
2. Elegir un proveedor (puedes abrir el enlace **"Obtener clave ↗"** directo desde el popup).
3. Pegar tu API Key y pulsar **Guardar**.
4. Puedes agregar varias API Keys (incluso del mismo proveedor) y **arrastrar las tarjetas** para definir cuál es la **Principal** y cuáles son tus **Respaldos**.

## Uso

1. Selecciona texto arrastrando el mouse, con **doble clic** o **triple clic** en cualquier página.
2. Pulsa el botón circular flotante y elige **Humanizar**, **Parafrasear** o **Corregir**.
3. Desde el modal puedes **Copiar**, **Volver a checar** (ignora caché y pide una nueva respuesta) o **Reemplazar** directamente en el campo de texto.
4. Para cerrar el modal, haz clic fuera, pulsa la **`X`** o presiona **`Escape`**.

> **Aviso de selección larga:** Si seleccionas más de 3,000 caracteres, el modal mostrará una advertencia antes de consumir cuota de tu API.

También puedes hacer **clic derecho** sobre el texto seleccionado para abrir el modal directamente desde el menú contextual.

## Modelos configurados por defecto

| Proveedor | Modelo por defecto |
| :--- | :--- |
| **Groq** *(Recomendado #1)* | `qwen/qwen3.8-27b` |
| **Google Gemini** | `gemini-2.5-flash` |
| **OpenRouter** | `openrouter/free` |
| **Mistral** | `mistral-small-latest` |
| **OpenAI** | `gpt-4o-mini` |
| **DeepSeek** | `deepseek-chat` |

## Desarrollo

- `npm run build` — Verifica tipos con TypeScript y compila todo el proyecto en `dist/`.
- `npm run dev` — Inicia el servidor de desarrollo con Vite.

Después de compilar, recarga la extensión en `chrome://extensions/` (o `edge://extensions/`) y refresca la pestaña donde estés probando.

## Problemas habituales

- **La extensión no responde tras recargar:** Refrescar la pestaña con `Ctrl+Shift+R`.
- **Error "Extension context invalidated":** Mismo caso, refrescar la pestaña.
- **Un proveedor falla con `429` o `401`:** Si tienes un respaldo configurado, Unown cambiará automáticamente al siguiente; revisa tu cuota o clave en el popup.
- **Aviso amarillo en Google Docs:** Es el banner temporal de `chrome.debugger` al pegar y desaparece automáticamente al terminar.

## Licencia

GNU GPL v3. Consultar el archivo [LICENSE](LICENSE) para más detalles.
