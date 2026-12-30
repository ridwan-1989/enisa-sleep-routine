const FULL_TURNS = 5
/** Share of a slice the pointer may land in, so it never stops on a line. */
const LANDING_ZONE = 0.75

export function pickWinner(count: number): number {
  return Math.floor(Math.random() * count)
}

/**
 * Next absolute rotation that puts slice `winner` under the top pointer.
 * Slice i is centred at i * sliceAngle clockwise from the top.
 */
export function nextRotation(current: number, winner: number, count: number): number {
  const slice = 360 / count
  const offset = (Math.random() - 0.5) * slice * LANDING_ZONE
  const target = -winner * slice + offset
  const forward = (((target - current) % 360) + 360) % 360
  return current + FULL_TURNS * 360 + forward
}
