// Hitungan murni untuk karusel 3D berbentuk lingkaran.
export const ringRadius = (count, width) => width / 2 / Math.tan(Math.PI / count)

export const ringIndex = (progress, count) => Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))))

export const ringProgress = (index, count) => index / (count - 1)

// 1 = tepat menghadap depan, 0 = sudah menyamping 90 derajat atau lebih
export function facing(angle) {
  const away = Math.abs(((angle % 360) + 540) % 360 - 180)
  return Math.max(0, 1 - away / 90)
}
