/** Geometry shared between the cake illustration and its overlay buttons. */
export const CAKE_VIEW_W = 680
export const CAKE_VIEW_H = 560

/** Horizontal centre of each candle inside the cake's viewBox. */
export const CANDLE_XS = [302, 340, 378] as const

export const CANDLE_COUNT = CANDLE_XS.length

/**
 * Invisible button hit areas laid over the SVG candles. Absolute percentages
 * map straight onto the 680 × 560 viewBox, so the accessible buttons line up
 * with the artwork at every size.
 */
export const CANDLE_TAP_SLOTS = CANDLE_XS.map((x) => ({
  left: `${((x - 19) / CAKE_VIEW_W) * 100}%`,
  top: `${(82 / CAKE_VIEW_H) * 100}%`,
  width: `${(38 / CAKE_VIEW_W) * 100}%`,
  height: `${(180 / CAKE_VIEW_H) * 100}%`,
}))
