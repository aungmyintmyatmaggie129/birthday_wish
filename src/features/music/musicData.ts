import type { Song } from '../../types'

/**
 * The music album playlist.
 * To add a song, drop its MP3 in `public/music/`, its cover in
 * `public/images/music-covers/`, and add one entry below.
 */
export const songs: Song[] = [
  {
    id: 1,
    title: 'Our First Song',
    artist: 'Aung Myint Myat',
    cover: '/images/music-covers/song1.jpg',
    src: '/music/song1.mp3',
  },
  {
    id: 2,
    title: 'Favorite Melody',
    artist: 'Aung Myint Myat',
    cover: '/images/music-covers/song2.jpg',
    src: '/music/song2.mp3',
  },
  {
    id: 3,
    title: 'Slow Dance in the Kitchen',
    artist: 'Aung Myint Myat',
    cover: '/images/music-covers/song3.jpg',
    src: '/music/song3.mp3',
  },
  {
    id: 4,
    title: 'Forever Starts Today',
    artist: 'Aung Myint Myat',
    cover: '/images/music-covers/song4.jpg',
    src: '/music/song4.mp3',
  },
]
