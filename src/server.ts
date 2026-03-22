import express from 'express'
import { CardService } from './services/CardService'

export const app = express()

app.set('json spaces', 2);

const cardService = new CardService()

app.get('/cards', async (_, response) => {
  try {
    const cards = await cardService.getAllCards()

    response.json(cards)
  } catch (error) {
    response.status(500).json({ error: 'Failed to fetch cards' })
  }
})

app.get('/cards/:cardId/:sizeId?', async (request, response) => {
  try {
    const { cardId, sizeId } = request.params

    const card = await cardService.getCardById(cardId, sizeId)

    response.json(card)
  } catch (error) {
    response.status(500).json({ error: 'Failed to fetch card' })
  }
})
