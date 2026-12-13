// File numbers are stable so that practice and article imagery can be reused.
export const shots = [8, 0, 1, 2, 3, 5, 4, 6, 7] as const
export const seconds = 5
export const cinema = '/film/'
export const still = (frame: number, small = false) =>
  cinema + (small ? 'thumb-' : 'still-') + frame + '.webp'
