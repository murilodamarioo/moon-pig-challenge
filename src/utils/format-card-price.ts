export function formatCardPrice(price: number): string {
  const formattedPrice = Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP'
  }).format(price / 100)

  return formattedPrice
}