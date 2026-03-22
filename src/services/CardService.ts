import { fetchRemoteData } from '../provider/MoopingDataProvider'

import { Card } from '../types/card'
import { Size } from '../types/size'
import { Template } from '../types/template'
import { GetAllCardsResponse } from '../types/http/get-all-cards'

import { getMultiplier } from '../utils/get-multiplier'
import { getCardPages } from '../utils/get-card-pages'
import { formatCardPrice } from '../utils/format-card-price'
import { getAvailableSizes } from '../utils/get-available-sizes'

export class CardService {
  async getAllCards(): Promise<GetAllCardsResponse[]> {
    const [cards, templates] = await Promise.all([
      fetchRemoteData<Card>('cards'),
      fetchRemoteData<Template>('templates')
    ])

    const data = cards.map(card => {
      const firstPageTemplateId = card.pages[0].templateId
      const template = templates.find(template => template.id === firstPageTemplateId)

      const title = card.title
      const imageUrl = template?.imageUrl
      const url = `/cards/${card.id}`

      return { title, imageUrl, url }
    })

    return data
  }

  async getCardById(cardId: string, sizeId?: string) {
    const [cards, sizes, templates] = await Promise.all([
      fetchRemoteData<Card>('cards'),
      fetchRemoteData<Size>('sizes'),
      fetchRemoteData<Template>('templates')
    ])

    const card = cards.find(card => card.id === cardId)

    if (!card) {
      throw new Error('Card not found')
    }

    const multiplier = sizeId ? getMultiplier(sizes, sizeId) : 1
    const totalPriceInPence = card.basePrice * multiplier

    const price = formatCardPrice(totalPriceInPence)

    const availableSizes = getAvailableSizes(card.sizes, sizes)

    const pages = getCardPages(card, templates)

    return {
      title: card.title,
      size: sizeId,
      availableSizes,
      imageUrl: pages[0].imageUrl,
      price,
      pages
    }
  }
}