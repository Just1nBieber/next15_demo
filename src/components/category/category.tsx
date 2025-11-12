"use client"
import React from "react"
import { memo, ReactElement, useRef, useState } from "react"
import { Col, Row } from "antd"
import styles from "./category.module.scss"
import type { ICategory } from "src/lib/getSwiper"
import classNames from "classnames"
import Image from "next/image"

interface CateProps {
  categoriesData: ICategory[]
}

const Category: React.FC<CateProps> = ({ categoriesData }: CateProps) => {

  return (
    <div className={styles["tab-category"]}>
      <div className={classNames("wrapper", styles.content)}>
        <Row>
          {categoriesData.map((item) => (
            <Col key={item.cid} span={6}>
              <div className={styles["category-item"]}>
                <Image
                  className={styles.image}
                  width={48}
                  height={48}
                  src={item.picStr}
                  alt={item.title || "category-img"}
                ></Image>

                <div className={styles.right}>
                  <div className={styles.title}>{item.title}</div>
                  {item.type === 1 && (
                    <div className={styles["sub-title"]}>
                      <span className={styles.count}>{item.count}</span>
                      <span className={styles.desc}>{item.desc}</span>
                    </div>
                  )}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  )
}

export default Category
