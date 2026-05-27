import axios from "axios";

export const getProductList = async (pagination: string) => {
  return (await axios.get('https://fakestoreapi.com/products')).data
}

export const getProductDetail = async (id: number) => {
  return (await axios.get('https://fakestoreapi.com/products/' + id)).data
}