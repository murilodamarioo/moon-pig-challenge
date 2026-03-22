import { Size } from './size'

export interface Card {
  id: string
  title: string
  sizes: string[]
  basePrice: number
  pages: { title: string, templateId: string }[]
}