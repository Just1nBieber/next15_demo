import React from "react"
import styles from "./grid-view.module.scss"
import { Row, Col } from "antd"
import Image from "next/image"
import type { IHotItem } from "../../lib/getContent"
import GridViewItem from "../grid-view-item/grid-view-item"
import Link from "next/link"

interface ViewProps {
  OuterData: IHotItem[]
}

const GridView: React.FC<ViewProps> = ({ OuterData }: ViewProps) => {
  return (
    <div className={styles["grid-view"]}>
      <Row>
        {OuterData.map((item, index) => {
          return (
            <Col key={item.id} span={6}>
              <Link href={`/item-detail/${item.products.id}`}>
              <div className={styles["view-item"]}>
                <GridViewItem InnerData={item.products} showTip={index === 0} />
              </div>
              </Link>
            </Col>
          )
        })}
      </Row>
    </div>
  )
}

export default GridView
