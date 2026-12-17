# PADEL SCORE

Marcador de pádel pensado como primer prototipo para Xiaomi Smart Band 9.

## Estado actual

Esta primera versión es un prototipo web para probar la interfaz y la lógica de puntuación desde Safari u otro navegador. **Todavía no es una aplicación instalable en la pulsera.** La compatibilidad y el método real de instalación en la Smart Band 9 se comprobarán antes de preparar esa versión.

## Archivos

- `index.html`: estructura de la pantalla.
- `style.css`: estilos adaptables.
- `scoring.js`: puntuación y controles.

## Reglas implementadas

- Partido al mejor de 3 sets.
- Juegos con puntuación 0, 15, 30, 40 y ventaja.
- Sets normales a 6 juegos, con diferencia de 2.
- Si se llega a 5-5, se juega un tie-break a 7 puntos, con diferencia de 2.
- Botón para deshacer el último punto.
- Botón para reiniciar el partido.

## Próximo paso

Probar el prototipo en el iPad, ajustar el diseño y validar todos los casos de puntuación. Después se investigará y probará el empaquetado compatible con la Xiaomi Smart Band 9.
