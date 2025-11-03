<template>
  <ul class="song-list">
    <!--
      1. Leemos el 'playlist' directamente desde el store.
      No necesitamos recibirlo por props.
    -->
    <li
      v-for="song in musicStore.playlist"
      :key="song.id"
      class="song-item"
      :class="{ 'is-playing': musicStore.currentSong?.id === song.id && musicStore.isPlaying }"
    >
      <div class="song-item-cover">
        <img :src="song.cover" :alt="song.title">
      </div>

      <div class="song-item-info">
        <span class="song-title">{{ song.title }}</span>
        <span class="song-artist">{{ song.artist }}</span>
      </div>

      <div class="song-item-controls">
        <span class="song-duration">{{ formatDuration(song.duration) }}</span>
        <!--
          2. Llamamos a la acción 'playOrPause' del store.
          El store se encargará de la lógica de qué hacer.
        -->
        <button @click="musicStore.playOrPause(song)" class="play-button">
          <!--
            3. Leemos el estado para decidir qué icono mostrar.
          -->
          <span v-if="musicStore.currentSong?.id === song.id && musicStore.isPlaying">❚❚</span>
          <span v-else>►</span>
        </button>
      </div>
    </li>
  </ul>
</template>

<script setup>
// 1. Importamos y nos conectamos al store.
import { useMusicStore } from '../stores/musicStore'
const musicStore = useMusicStore()

// Función de utilidad para formatear segundos a MM:SS
function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}
</script>
