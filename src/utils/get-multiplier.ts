import { Size } from "../types/size";

export function getMultiplier(sizes: Size[], sizeId: string) {
  const size = sizes.find(size => size.id === sizeId)

  const multiplier = size ? size.priceMultiplier : 1

  return multiplier
}