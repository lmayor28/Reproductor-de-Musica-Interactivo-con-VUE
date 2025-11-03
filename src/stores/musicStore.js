import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { songData } from '../data/songs.js' // Importamos nuestros datos de ejemplo

// 1. DEFINICIÓN DEL STORE
// 'useMusicStore' es el nombre de nuestro "hook"
// 'music' es el ID único de este store
export const useMusicStore = defineStore('music', () => {
  // 2. STATE (Estado)
  // Estado reactivo que almacena nuestra lista de canciones y el estado actual.
  const playlist = ref([])
  const currentSong = ref(null)
  const isPlaying = ref(false)

  // 3. GETTERS (Computados)
  // Datos derivados del estado.

  // Devuelve la canción actual formateada
  const currentSongDetails = computed(() => {
    if (currentSong.value) {
      return currentSong.value
    }
    return {
      title: 'No hay canción seleccionada',
      artist: 'Por favor, elige una',
      cover: 'https://placehold.co/100x100/121212/121212?text=?',
    }
  })

  // Devuelve el índice de la canción actual en la lista
  const currentSongIndex = computed(() => {
    return playlist.value.findIndex((song) => song.id === currentSong.value?.id)
  })

  // 4. ACTIONS (Acciones)
  // Métodos que modifican el estado.

  /**
   * Carga la lista de reproducción inicial (simula una llamada a API)
   */
  function loadPlaylist() {
    playlist.value = songData
  }

  /**
   * Establece una canción como la actual y la reproduce.
   * Si es la misma canción, la pausa o reanuda.
   * @param {object} song - El objeto de la canción a reproducir.
   */
  function playOrPause(song = null) {
    // Si se proporciona una canción y no es la actual
    if (song && song.id !== currentSong.value?.id) {
      currentSong.value = song
      isPlaying.value = true
      return
    }

    // Si se llama sin canción, o es la misma canción
    if (currentSong.value) {
      isPlaying.value = !isPlaying.value
    }
  }

  /**
   * Pasa a la siguiente canción de la lista.
   */
  function playNext() {
    if (!currentSong.value) return

    let nextIndex = currentSongIndex.value + 1
    // Si llegamos al final, vuelve al principio
    if (nextIndex >= playlist.value.length) {
      nextIndex = 0
    }

    currentSong.value = playlist.value[nextIndex]
    isPlaying.value = true
  }

  function cancionAleatoria() {
    if (!currentSong.value) return

    const randomIndex = Math.floor(Math.random() * playlist.value.length)

    console.log(randomIndex)
    currentSong.value = playlist.value[randomIndex]
    isPlaying.value = true
  }

  /**
   * Retrocede a la canción anterior de la lista.
   */
  function playPrev() {
    if (!currentSong.value) return

    let prevIndex = currentSongIndex.value - 1
    // Si estamos en el principio, va al final
    if (prevIndex < 0) {
      prevIndex = playlist.value.length - 1
    }

    currentSong.value = playlist.value[prevIndex]
    isPlaying.value = true
  }

  // 5. RETURN
  // Exponemos todo lo que nuestros componentes necesitarán.
  return {
    // State
    playlist,
    currentSong,
    isPlaying,

    // Getters
    currentSongDetails,

    // Actions
    loadPlaylist,
    playOrPause,
    cancionAleatoria,
    playNext,
    playPrev,
  }
})
