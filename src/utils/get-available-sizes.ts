import { AvailableSize } from '../types/available-size'
import { Card } from '../types/card'
import { Size } from '../types/size'

export function getAvailableSizes(cardSizes: string[], sizes: Size[]): AvailableSize[] {
  const availableSizes = sizes
    .filter(size => cardSizes.includes(size.id))
    .map(size => ({
      id: size.id,
      title: size.title
    }))

  return availableSizes
}