<template>
  <!-- Solo mostramos los controles si hay una canción seleccionada -->
  <footer class="player-controls" v-if="musicStore.currentSong">
    <div class="player-info">
      <!-- 1. Leemos el getter 'currentSongDetails' del store -->
      <img :src="musicStore.currentSongDetails.cover" alt="Cover" />
      <div>
        <span class="song-title">{{ musicStore.currentSongDetails.title }}</span>
        <span class="song-artist">{{ musicStore.currentSongDetails.artist }}</span>
      </div>
    </div>

    <div class="player-buttons">
      <!-- 2. Llamamos a las acciones del store -->
      <button @click="musicStore.playPrev">⏮</button>
      <button @click="musicStore.playOrPause()" class="play-pause-btn">
        <!-- 3. Leemos el estado 'isPlaying' del store -->
        <span v-if="musicStore.isPlaying">❚❚</span>
        <span v-else>►</span>
      </button>
      <button @click="musicStore.playNext">⏭</button>
      <button @click="musicStore.cancionAleatoria">⇄</button>
    </div>

    <!-- Podríamos añadir una barra de progreso aquí -->
    <div class="player-progress">
      <!-- (Implementación futura) -->
    </div>
  </footer>
</template>

<script setup>
// 1. Importamos y nos conectamos al store
import { useMusicStore } from '../stores/musicStore'
const musicStore = useMusicStore()

// Este componente está 100% sincronizado con SongList
// gracias a Pinia, sin necesidad de props o eventos.
</script>
