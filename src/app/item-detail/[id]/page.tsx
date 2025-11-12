"use client"

// 导入zustand 创建的store
import { useItemStore } from "@/store/useItemStore"
import { useState, useRef } from "react"
import { Carousel } from "antd"
import { message } from 'antd';
import type { CarouselRef } from "antd/es/carousel"
import { useParams } from "next/navigation"
import ProductImage from "@/components/product-image/product-image"
import TagSection from "@/components/suggest-section/suggest-section"
import Favor from "@/components/favor/favor"
import styles from "./page.module.scss"
import classNames from "classnames"
import Image from "next/image"

export default function DetailPage() {
  // 拿到轮播图方法
  const bannerRef = useRef<CarouselRef>(null)

  // 设置currentIndex
  const [currentIndex, setCurrentIndex] = useState<number>(0)

  // 设置btnIndex 用于记录active
  const [btnIndex, setBtnIndex] = useState<number>(-1)

  // 获取参数
  const params = useParams()

  // 解构id
  const { id } = params

  // 拿取store数据
  const hotProduct = useItemStore((state) => state.hotProduct)

  const detailItem = hotProduct.find((item) => {
    return item.products.id == Number(id)
  })

  console.log("detailItem", detailItem)

  const loading = useItemStore((state) => state.loading)

  if (loading) {
    return <div>正在加载详情数据...</div> // 全局共享的 loading 状态
  }

  // 验证是否拿到
  console.log("Link URL 传递过来的Id是 ->", id)

  const onChange = (currentSlide: number) => {
    setCurrentIndex(currentSlide)
  }

  const handlePrev = () => {
    bannerRef.current?.prev()
    setBtnIndex(0)
  }

  const handleNext = () => {
    bannerRef.current?.next()
    setBtnIndex(1)
  }

  const handleClick = () => {
    if (starActive == false) {
      setStarActive(true)
    } else if (starActive == true) {
      setStarActive(false)
    }
  }

  return (
    <div className="wrapper">
      <div className={styles["detail-info"]}>
        <div className={styles.left}>
          <h1>商品详情页</h1>
          <p>正在显示Id为: {id}的商品</p>
          <div className={styles.outer}>
            <Carousel
              ref={bannerRef}
              afterChange={onChange}
              className={styles["detailCarousel"]}
              dots={false}
            >
              {detailItem?.products.picUrls.map((item, index) => {
                return (
                  <div key={item} className={styles.carouselItem}>
                    <ProductImage
                      src={item}
                      alt="picture"
                      isActive={currentIndex === index}
                    />
                  </div>
                )
              })}
            </Carousel>
            {/* <div className={styles.dots}>
              {detailItem?.products.picUrls.map((item, index) => {
                return (
                  <span
                    key={item}
                    className={classNames(
                      styles.dot,
                      currentIndex === index ? styles.active : ""
                    )}
                  ></span>
                )
              })}
            </div> */}
            <button
              aria-label="上一页"
              className={classNames(
                styles.prev,
                btnIndex === 0 ? styles.btnActive : ""
              )}
              onClick={handlePrev}
            >
              <span></span>
            </button>
            <button
              aria-label="下一页"
              className={classNames(
                styles.next,
                btnIndex === 1 ? styles.btnActive : ""
              )}
              onClick={handleNext}
            >
              <span></span>
            </button>
          </div>
        </div>
        <div className={styles.right}>
          <h1 className={styles["top-desc"]}>
            <div className={styles.name}>{detailItem?.products.name}</div>
          </h1>
          <div className={styles["middleInfo"]}>
            <div id="zoom-portal" className={styles["zoom-portal"]}></div>
            <div className={styles["info-card"]}>
              <div className={styles["suggestWords"]}>
                <TagSection
                  tagWord={detailItem!.products.suggestWord}
                  type={"typeGray"}
                />
              </div>
              <div
                title="btn"
                className={styles.btnCard}
                style={{
                  backgroundImage: `url('${detailItem?.matchedBgUrl}')`,
                }}
              >
                <div className={styles.leftWrapper}>
                  <div className={styles["priceLayout"]}>
                    <div className={styles["info"]}></div>
                    <div className={styles.discountPrice}>
                      <span className={styles.after}>券后</span>
                      <span className={styles.afterRmb}>￥</span>
                      <span className={styles.biggerText}>
                        {detailItem?.products.minPrice}
                      </span>
                    </div>
                    <div className={styles.originalPrice}>
                      <span className={styles.before}>优惠前</span>
                      <span className={styles.beforeRmb}>￥</span>
                      {detailItem?.products.originalCost}
                    </div>
                  </div>
                  <div className={styles.sold}>
                    <span className="cn">已售</span>
                    <span className="num">9999+</span>
                  </div>
                </div>
                <div className={styles["rightWrapper"]}>
                  <div className={styles["logoWrapper"]}>
                    {detailItem?.matchedTextUrl && (
                      <img
                        className={styles.textImg}
                        src={detailItem.matchedTextUrl} // 在这个 "安全区" 内部，TS 知道它一定是 string
                        alt="pic"
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className={styles.tag}>
                <TagSection
                  tagWord={detailItem?.products.tags}
                  type={"typeOrange"}
                />
                <TagSection
                  tagWord={detailItem?.products.brandName}
                  type={"typeOrange"}
                />
                <TagSection
                  tagWord={detailItem?.products.couponLabelDesc}
                  type={"typeOrange"}
                />
              </div>
            </div>
          </div>
          <div className={styles.buyNow}>
            <button className={styles.putInSc}>加入购物车</button>
            <button className={styles.disCountBuy}>领券购买</button>
            <div className={styles.favor}>
              <Favor></Favor>
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}
