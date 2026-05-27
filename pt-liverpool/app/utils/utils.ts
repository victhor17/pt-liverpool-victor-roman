

import { tProduct } from "@/app/utils/types";
const orderByPriceOrRating = (orderBy: 'rating' | 'price', orderDEfinition: 'm-to-M' | 'M-to-m') => {

}



export const orderBySelector = (order: string, data: any[]) => {
  switch (order) {
    case "a":
      return [...data].sort((a: tProduct, b: tProduct) => a.price - b.price);
    case "b":
      return [...data].sort((a: tProduct, b: tProduct) => b.price - a.price);
    case 'c':
      return [...data].sort((a: tProduct, b: tProduct) => a.rating.count - b.rating.count);
    case "d":
      return [...data].sort((a: tProduct, b: tProduct) => b.rating.count - a.rating.count);
    default:
      return data;
  }
}