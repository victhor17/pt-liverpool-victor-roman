export type tProduct = {
  id: number
  image: string,
  title: string,
  category: string,
  price: number,
  rating: {
    rate: string,
    count: number
  }
  description?: string
}

export type tgridProps = {
  productsList: tProduct[]
}