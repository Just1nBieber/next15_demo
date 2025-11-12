import { create } from "zustand"

import { getContentData } from "src/lib/getContent"
import { getMultiData } from "src/lib/getSwiper"
import { getBackgroundData } from "src/lib/getBtnBackground"

import type { IHotItem as OriginalHotItem } from "src/lib/getContent"
import type { IBanner, ICategory, IRecommend, IDigitalData } from "src/lib/getSwiper"
import type { ImageInfo } from "src/app/api/background/route"

interface IHotItem extends OriginalHotItem {
  matchedBgUrl: string; 
  matchedTextUrl: string;
}

// 3. 定义 Store 的 "形状"
interface ItemsState {
  // 你的所有数据
  banners: IBanner[]
  categorys: ICategory[]
  recommends: IRecommend[]
  // (修复 2a): 允许为 null，以便设置安全的默认值
  digitalData: IDigitalData | null 
  hotProduct: IHotItem[]
  BtnBackground: ImageInfo[]
  loading: boolean
  // 4. "Action": 获取所有数据的函数
  fetchAllData: () => Promise<void>
}

export const useItemStore = create<ItemsState>((set) => ({
  banners: [],
  categorys: [],
  recommends: [],
  digitalData: null, 
  hotProduct: [],
  loading: true,
  BtnBackground: [],

  // 发起网络请求
  fetchAllData: async () => {
    set({ loading: true }) //开始加载

    try {
      const [contentData, multiData, BtnBackground] = await Promise.all([getContentData(), getMultiData(), getBackgroundData()])

      const hotProduct = contentData.data.hotProduct.map((item, index) => {
        const backgroundIndex = index % BtnBackground.length
        const backgroundObject = BtnBackground[backgroundIndex]
        const matchedBgUrl = backgroundObject.bgUrl
        const matchedTextUrl = backgroundObject.textImg
        return {
          ...item,
          matchedBgUrl,
          matchedTextUrl
        }
      })

      set({
        banners: multiData.data.banners,
        categorys: multiData.data.categorys,
        recommends: multiData.data.recommends,
        digitalData: multiData.data.digitalData,
        hotProduct: hotProduct,
        loading: false,
        BtnBackground
      })
    } catch (error) {
      console.error("加载数据失败", error)
      set({ loading: false }) // 即使失败也要结束加载
    }
  },
}))