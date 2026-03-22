export interface GetCardResponse {
  title: string
  size: string
  availableSizes: { id: string, title: string }[]
  imageUrl: string | undefined
  price: string
  pages: {
    title: string
    width: number
    height: number
    imageUrl: string | undefined
  }[]
}