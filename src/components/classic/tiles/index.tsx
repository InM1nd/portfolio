import { appscanner } from './appscanner'
import { buzzle } from './buzzle'
import { cortex } from './cortex'
import { deskbeam } from './deskbeam'
import { fitloyalty } from './fitloyalty'
import { flick } from './flick'
import { grabbit } from './grabbit'
import { jobber } from './jobber'
import { karten } from './karten'
import { marswalk } from './marswalk'
import { obrio } from './obrio'
import { tandem } from './tandem'
import { tripweave } from './tripweave'

export const TILES = {
  ...appscanner, ...buzzle, ...cortex, ...deskbeam, ...fitloyalty, ...flick, ...grabbit,
  ...jobber, ...karten, ...marswalk, ...obrio, ...tandem, ...tripweave,
}
export type TileArt = keyof typeof TILES
