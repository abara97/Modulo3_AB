# Proyecto Módulo 3 - Guía de Hoteles

## Características implementadas
- **Carousel superior (`index.html`)**: Con indicadores, controles anterior/siguiente y velocidad configurada por JavaScript (`interval: 2500` ms) en `js/scripts.js`.
- **Collapse y Multi-Collapse (`index.html`)**: Botones individuales para cada bloque informativo y un botón general para desplegar/ocultar todos simultáneamente.
- **Tooltips y Popovers (`index.html`)**: Contexto adicional al pasar el cursor sobre los títulos de los hoteles (`data-toggle="tooltip"`) y al hacer clic en los botones de reserva (`data-toggle="popover"`).
- **Modal con formulario y eventos JS (`index.html` y `js/scripts.js`)**: Ubicado al final del `body`, activado por un botón que cambia de estado dinámicamente escuchando los eventos `show.bs.modal` y `hidden.bs.modal`.
- **Tabs responsive y Accordion (`precios.html`)**: Navegación por pestañas adaptable a móviles (`flex-column flex-sm-row`) con tabla comparativa, acordeón de medios de pago con tarjetas y comentarios.

## Instalación y ejecución
1. Descomprime el archivo ZIP.
2. Ejecuta `npm install` para descargar las dependencias.
3. Ejecuta `npm run dev` para levantar el servidor local.
4. Sube los cambios a tu repositorio de Bitbucket con Git.
