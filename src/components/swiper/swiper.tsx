"use client"

import React from "react"
import {  memo, ReactElement, useRef, useState } from "react";
import { Carousel } from "antd"
import type { CarouselRef } from 'antd/es/carousel';
import styles from "./swiper.module.scss"
import type { IBanner } from "src/lib/getSwiper"
import classNames from "classnames"
import Image from "next/image"

interface SwiperProps {
  swiperData: IBanner[]
}


const Swiper: React.FC<SwiperProps> = ({ swiperData }: SwiperProps) => {
  const bannerRef = useRef<CarouselRef>(null);

  const [currentIndex, setCurrentIndex] = useState<number>(0)

  function afterChange(current: number) {
    setCurrentIndex(current)
  }

  function handlePrev() {
    bannerRef.current?.prev()
  }

  function handleNext() {
    bannerRef.current?.next()
  }

  return (
    <div className={styles["top-swiper"]}>
      <div className={classNames("wrapper", styles.content)}>
        <Carousel
          ref={bannerRef}
          className={styles["carousel"]}
          autoplay
          autoplaySpeed={1500}
          fade
          infinite
          dots={false}
          afterChange={afterChange}
        >
          {swiperData.map((item, index) => {
            return (
              <div className={styles["swiper-item"]} key={item.id}>
                <div
                  className={styles["swiper-bg"]}
                  style={{
                    backgroundImage: `url(${item.backendPicStr})`,
                  }}
                ></div>
                <Image
                  className={styles.image}
                  src={item.picStr!}
                  alt="banner"
                  width={1100}
                  height={480}
                ></Image>
              </div>
            )
          })}
        </Carousel>
        <div className={styles.dots}>
          {swiperData.map((item, index) => {
            return <span key={index} className={classNames(styles.dot, currentIndex === index ? styles.active : '')}></span>
          })}
        </div>
        <button aria-label="上一页" className={styles.prev} onClick={handlePrev}>
          <span></span>
        </button>
        <button aria-label="下一页" className={styles.next} onClick={handleNext}>
          <span></span>
        </button>
      </div>
    </div>
  )
}

export default Swiper
