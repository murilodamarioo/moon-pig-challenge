import { Card } from '../types/card'
import { Page } from '../types/page'
import { Template } from '../types/template'

export function getCardPages(card: Card, templates: Template[]): Page[] {
  const pages = card.pages.map(page => {
    const template = templates.find(template => template.id === page.templateId)

    return {
      title: page.title,
      width: template?.width || 0,
      height: template?.height || 0,
      imageUrl: template?.imageUrl || ''
    }
  })

  return pages
}