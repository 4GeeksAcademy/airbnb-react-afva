export const nextImageIndex = (current: number, direction: -1 | 1, imageCount: number) =>
  (current + direction + imageCount) % imageCount;

export const nextGuestCount = (current: number, direction: -1 | 1, capacity: number) =>
  Math.max(1, Math.min(capacity, current + direction));