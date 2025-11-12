import { cache } from 'react'
import type { IResponse } from '../type/type'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

interface ISContent {
  code: number,
  allProduct: IAllProduct[]
}


interface IAllProduct {
  picIds?: string[],
  couponLabelDesc: string,
  picUrls?: string[],
  coverUrl?: string,
  name: string,
  id: number,
  brandName: string,
  suggestWord: string,
  minPrice: number,
  originalCost: number,
  maxPrice: number
}

