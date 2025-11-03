<template>
  <AppHeader />
  <main>
    <SongList />
  </main>
  <PlayerControls />
  <audio ref="audioPlayer" @ended="musicStore.playNext"></audio>
</template>

<script setup>
import { onMounted, ref, watchEffect } from 'vue'
import AppHeader from './components/AppHeader.vue'
import SongList from './components/SongList.vue'
import PlayerControls from './components/PlayerControls.vue'
import { useMusicStore } from './stores/musicStore'

// --- LÓGICA DE SINCRONIZACIÓN DE AUDIO ---

// 1. Obtenemos acceso al store de Pinia
const musicStore = useMusicStore()

// 2. Creamos una referencia (ref) para el elemento <audio>
const audioPlayer = ref(null)

// 3. Cargamos la lista de canciones inicial
onMounted(() => {
  musicStore.loadPlaylist()
})

// 4. EL OBSERVADOR MÁGICO: watchEffect
// `watchEffect` es un hook de Composition API que se ejecuta
// automáticamente cada vez que una de las dependencias reactivas
// dentro de él cambia. Es perfecto para sincronizar.
watchEffect(() => {
  // Obtenemos los valores actuales del store
  const song = musicStore.currentSong
  const isPlaying = musicStore.isPlaying

  // Asegurarnos de que el reproductor de audio esté listo
  if (!audioPlayer.value) return

  // CASO 1: Si hay una canción seleccionada...
  if (song) {
    // ...y su URL no es la que ya está cargada en el reproductor...
    if (audioPlayer.value.src !== song.audioUrl) {
      // ...cargamos la nueva URL de la canción.
      audioPlayer.value.src = song.audioUrl
    }

    // CASO 2: Sincronizar el estado de reproducción
    if (isPlaying) {
      // Si el store dice "reproduciendo", le damos play.
      audioPlayer.value.play()
    } else {
      // Si el store dice "pausado", le damos pausa.
      audioPlayer.value.pause()
    }
  } else {
    // CASO 3: No hay ninguna canción seleccionada
    // Pausamos el reproductor y limpiamos la URL.
    audioPlayer.value.pause()
    audioPlayer.value.src = ''
  }
})
</script>
