"use client"

import styles from "./page.module.scss"
import Swiper from "@/components/swiper/swiper"
import Category from "@/components/category/category"
import Recommend from "@/components/recommend/recommend"
import SectionTitle from "@/components/section-title/section-title"
import classNames from "classnames"
import GridView from "@/components/grid-view/grid-view"
import DigitalPanel from "@/components/digitalPanel/digitalPanel"

// 导入zustand 创建的store
import  { useItemStore } from "@/store/useItemStore"

export default function Home() {
  const banners = useItemStore((state) => state.banners)
  const categorys = useItemStore((state) => state.categorys)
  const recommends = useItemStore((state) => state.recommends)
  const hotProduct = useItemStore((state) => state.hotProduct)
  const digitalData = useItemStore((state) => state.digitalData)
  const loading = useItemStore((state) => state.loading)

  if (loading) {
    return <div>正在加载全局数据...</div> // 全局共享的 loading 状态
  }

  return (
    <div className={styles.home}>
      <div className="banner">
        <Swiper swiperData={banners}></Swiper>
      </div>
      <div className="category">
        <Category categoriesData={categorys}></Category>
      </div>
      <div className="recommend">
        <Recommend recommendsData={recommends}></Recommend>
      </div>
      <div className={classNames("wrapper", styles.content)}>
        <SectionTitle title="网易好物" />
        <GridView OuterData={hotProduct} />
        {digitalData && <DigitalPanel digitalData={digitalData} />}
      </div>
    </div>
  )
}
