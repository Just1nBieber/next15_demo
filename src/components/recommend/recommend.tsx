"use client"
import React from "react"
import { memo, ReactElement, useRef, useState } from "react"
import { Col, Row } from "antd"
import styles from "./recommend.module.scss"
import type { IRecommend } from "src/lib/getSwiper"
import classNames from "classnames"
import Image from "next/image"

interface RecommendProps {
  recommendsData: IRecommend[]
}

const Recommend: React.FC<RecommendProps> = ({
  recommendsData,
}: RecommendProps) => {
  return (
    <div className={styles.recommend}>
      <div className={classNames("wrapper", styles.content)}>
        <Row>
          {recommendsData.map((item) => {
            return (
              <Col key={item.id} span={12}>
                <div className="recommend">
                  <div className="content">
                    <Image
                      className={styles.image}
                      src={item.picStr!}
                      alt="recommend"
                      width={542}
                      height={300}
                    ></Image>
                  </div>
                </div>
              </Col>
            )
          })}
        </Row>
      </div>
    </div>
  )
}

export default Recommend
