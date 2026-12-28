/** A single track shown in the music album. */
export interface Song {
  id: number
  title: string
  artist: string
  cover: string
  src: string
}

/** A single photo shown in the memories album. */
export interface Memory {
  id: number
  src: string
  caption: string
  date?: string
}

/** The four little experiences on the homepage. */
export type FeatureId = 'music' | 'memories' | 'letter' | 'birthday'

/** Which popup is currently open, or `null` when we're on the homepage. */
export type ModalId = FeatureId | null
