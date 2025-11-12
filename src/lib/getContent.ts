import { cache } from 'react'
import type { IResponse } from '../type/type'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export interface IContentOuter {
  count: number,
  hasMore: boolean,
  hotProduct: IHotItem[]
}

export interface IHotItem {
  id: number,
  products: IHotInner
}

export interface IHotInner {
  picIds: string[],
  picUrls: string[],
  coverUrl: string,
  couponLabelDesc: string,
  name: string,
  type?: number,
  minPrice: number,
  originalCost: number,
  id: number,
  maxPrice: number,
  tags: string,
  brandName: string,
  suggestWord: string,
  pubTime: number
}

export const getContentData = cache(async (): Promise<IResponse<IContentOuter>> => {
  const res = await fetch(BASE_URL + '/hotproduct_v2/gets', {
    method: 'GET',
    next: { revalidate: 36000 }
  })

    if(!res.ok) {
    console.log(BASE_URL + '/hotproduct_v2/gets', '🙂check')
    throw new Error("Failed to fetch multi data, Please check network")
  }

  return res.json()
})