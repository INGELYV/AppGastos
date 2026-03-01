# Juego de Solitario (Solitaire)

Este documento detalla el plan para crear un juego de Solitario completo en tecnologías web estándar (HTML, CSS y Vanilla JS) con un diseño muy atractivo, moderno y con animaciones suaves que brinden una experiencia "premium".

## User Review Required

> [!IMPORTANT]
> A continuación presento mi plan de arquitectura web. El juego vivirá en la carpeta `d:/Mi unidad/1. INGELYV SPA/1.4 AUT INGELYV/PROYECTOS ANTIGRAVITY/PROBANDO`. 
> Revisa la estructura y el diseño visual y confirma si estás de acuerdo en proceder con la ejecución.

## Proposed Changes

### Archivos del Proyecto

Todos los archivos se crearán en la ruta `d:/Mi unidad/1.../PROBANDO/solitario/`.

#### [NEW] index.html
Contendrá la estructura principal del juego:
- Un tablero principal (`#game-board`).
- Pila de robo (`#stock`) y pila de descarte (`#waste`).
- Pilas de fundación (`#foundations`).
- Las 7 columnas del tablero (`#tableau`).
- Elementos de UI: Contador de movimientos, temporizador, botón de "Nuevo juego".

#### [NEW] style.css
Diseño general y animaciones:
- Layout fluido usando CSS Grid y Flexbox.
- Paleta de colores atractiva (tonos verdes oscuros para el tapete, o soporte para modo oscuro / temas alternativos).
- Efectos *glassmorphism* para el UI, sombras suaves, y micro-animaciones en hover/arrastrar-soltar.
- Diseño "responsive" para escritorio y tablet.

#### [NEW] script.js
Manejará toda la lógica y reglas del solitario Klondike:
1. **Estado del Juego:** Generación de la baraja (52 cartas), función para barajar (Fisher-Yates) y distribución inicial.
2. **Sistema Drag and Drop:** API de Drag and Drop de HTML5 para mover cartas y columnas enteras.
3. **Reglas:** Validación estricta para asegurar que una carta solo pueda ir en la fundación (orden ascendente, mismo palo) o en el tablero (color alterno, orden descendente).
4. **Ciclo de Juego:** Detectar la condición de victoria para mostrar una animación y mensaje de éxito.

## Verification Plan

### Manual Verification
1. Abrir `index.html` en el navegador del usuario.
2. Verificar que las cartas se repongan correctamente.
3. Arrastrar y soltar una carta válida e inválida para asegurar que las reglas se aplican.
4. Jugar una partida para revisar el temporizador, conteo de movimientos y final de juego.
