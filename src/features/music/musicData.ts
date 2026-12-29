import type { Song } from '../../types'

/**
 * The music album playlist.
 * To add a song, drop its MP3 in `public/music/`, its cover in
 * `public/images/music-covers/`, and add one entry below.
 */
export const songs: Song[] = [
  {
    id: 1,
    title: 'သမုဒယနဲ့ချည်တဲ့နွယ်',
    artist: 'G Fatt',
    cover: '/images/music-covers/G_Fatt_Thamudaya.jpg',
    src: '/music/G_Fatt_Thamudaya.mp3',
  },
  {
    id: 2,
    title: 'ကမ္ဘာအဆက်ဆက်',
    artist: 'Bunny Phyoe Ft.Amera Hpone',
    cover: '/images/music-covers/Bunny_Phyo_Kabar_ASatSat.jpg',
    src: '/music/Bunny_Phyoe_Kabar_ASatSat.mp3',
  },
  {
    id: 3,
    title: 'On Your Shoulder',
    artist: 'D-Vision',
    cover: '/images/music-covers/D_Vision_On_Your_Shoulder.jpg',
    src: '/music/D_Vision_On_Your_Shoulder.mp3',
  },
  {
    id: 4,
    title: 'Simp For You',
    artist: 'Yung Hugo Ft.Ye\' ly',
    cover: '/images/music-covers/Yung_Hugo_Simp_For_You.jpg',
    src: '/music/Yung_Hugo_Simp_For_You.mp3',
  },
]
