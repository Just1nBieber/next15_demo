import { cache } from "react"
import type { IResponse } from "../type/type"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export interface multiData {
  banners: IBanner[]
  categorys: ICategory[]
  recommends: IRecommend[]
  digitalData: IDigitalData
}

export interface IBanner {
  id: number
  productId: number
  picId?: number
  backendPicId?: number
  addTime?: number
  position?: number
  type: number
  url: string
  bannerExtJson?: null
  isSetTime?: number
  beginTime?: number
  endTime?: null
  picStr: string
  backendPicStr: string
}

export interface ICategory {
  cid?: number
  picStr: string
  title?: string
  tabIndex?: number
  targetUrl: string
  count?: number
  desc?: string
  type: number
}

export interface IDigitalData {
  digitalIcon?: string
  name?: string
  desc?: string
  buyNow?: string
  picStr?: string
  picStr2?: string
  picStr1?: string
}

export interface IRecommend {
  id: number
  picStr: string
  title: string
}


export const getMultiData = cache(async (): Promise<IResponse<multiData>> => {
  const res = await fetch(BASE_URL + "/home/info", {
    method: "GET",
    next: { revalidate: 36000 },
  })

  if(!res.ok) {
    console.log(BASE_URL + "/home/info", '🙂check')
    throw new Error("Failed to fetch multi data, Please check network")
  }

  return res.json()
})