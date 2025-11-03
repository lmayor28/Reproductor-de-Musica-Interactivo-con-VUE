---

# Reproductor de Música Interactivo con Vue y Pinia

Este proyecto es un reproductor de música interactivo construido con Vue 3 (Composition API) y Vite. Su objetivo principal es demostrar cómo gestionar un estado de audio complejo y sincronizar múltiples componentes de forma eficiente utilizando Pinia como gestor de estado centralizado.

## Concepto Principal: Arquitectura basada en Estado

La lógica central del reproductor no reside en los componentes, sino en el store de Pinia (`src/stores/musicStore.js`). Este store actúa como la "única fuente de verdad" para:

*   **La lista de canciones** (`playlist`).
*   **La canción que está sonando** (`currentSong`).
*   **El estado de reproducción** (si está pausado o sonando) (`isPlaying`).
*   **Las acciones para manipular el estado** (ej. `playOrPause`, `playNext`, `playPrev`, `cancionAleatoria`).

### Sincronización de Componentes

Gracias a Pinia, los componentes están completamente desacoplados y solo se comunican con el store:

*   **`SongList.vue`**: Lee la `playlist` del store y la renderiza. Al hacer clic en una canción, llama a la acción `musicStore.playOrPause(song)`. También reacciona a los cambios de `currentSong` y `isPlaying` para mostrar el estado "is-playing" visualmente.
*   **`PlayerControls.vue`**: Lee los detalles de la canción actual (`currentSongDetails`) y el estado `isPlaying` del store para mostrar la información y el icono correcto (play/pausa). Llama a las acciones `playOrPause`, `playNext`, `playPrev` y `cancionAleatoria`.

### Lógica del Audio

El elemento `<audio>` HTML5 se encuentra en `App.vue`.

Un `watchEffect` en `App.vue` observa reactivamente el estado del store de Pinia (`currentSong` y `isPlaying`). Cuando estos valores cambian, el `watchEffect` se ejecuta automáticamente para:

1.  Actualizar el `src` del elemento `<audio>` con la `audioUrl` de la nueva canción.
2.  Llamar a `.play()` o `.pause()` en el elemento `<audio>` según el estado de `isPlaying`.

Además, el evento `@ended` del reproductor de audio está vinculado a la acción `musicStore.playNext` para implementar la reproducción automática de la siguiente canción.

## Características

*   **Lista de Canciones**: Muestra la lista completa de canciones cargada desde `src/data/songs.js`.
*   **Reproducción**: Inicia o pausa la canción seleccionada.
*   **Controles del Reproductor**: Un pie de página fijo permite controlar la reproducción (Play/Pausa, Siguiente, Anterior, Aleatorio).
*   **Estado Visual**: La canción que está sonando actualmente se resalta en la lista (`.is-playing`).
*   **Reproducción Continua**: Al terminar una canción, la siguiente en la lista se reproduce automáticamente.

## Tecnologías Utilizadas

*   **Vue 3**: Framework principal, utilizando la sintaxis `<script setup>` (Composition API).
*   **Pinia**: Gestor de estado centralizado para Vue.
*   **Vite**: Herramienta de frontend para el desarrollo y compilación.
*   **ESLint + Prettier**: Para el formateo y la calidad del código.

## Instalación y Ejecución del Proyecto

1.  **Clona el repositorio:**
    ```bash
    git clone <URL-DEL-REPOSITORIO>
    cd <NOMBRE-DEL-REPOSITORIO>
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

4.  Abre la URL indicada (usualmente `http://localhost:5173`) en tu navegador.

## Scripts Disponibles

Basado en `package.json`:

*   `npm run dev`: Inicia el servidor de desarrollo con hot-reload.
*   `npm run build`: Compila y minimiza el proyecto para producción.
*   `npm run preview`: Sirve localmente la compilación de producción.
*   `npm run lint`: Ejecuta ESLint para encontrar y corregir problemas en el código.
*   `npm run format`: Formatea el código fuente usando Prettier.
