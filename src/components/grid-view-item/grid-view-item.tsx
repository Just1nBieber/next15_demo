import React from "react"
import styles from "./grid-view-item.module.scss"
import Image from "next/image"
import type { IHotInner } from "../../lib/getContent"
import Link from "next/link"

interface ItemProps {
  InnerData: IHotInner
  showTip: boolean
}

const GridViewItem: React.FC<ItemProps> = ({
  InnerData,
  showTip,
}: ItemProps) => {
  return (
    <div className={styles["grid-view-item"]}>
      <div className={styles["item-image"]}>
        <Image
          src={InnerData?.coverUrl}
          alt={InnerData.name}
          width={263}
          height={263}
        />
        {showTip && (
          <div className={styles.tip}>
            <div className={styles["min-price"]}>¥{InnerData?.minPrice}</div>
            <div className={styles["original-cost"]}>
              ¥{InnerData?.originalCost}
            </div>
          </div>
        )}
      </div>
      <div className={styles["item-info"]}>
        {/* 标签 */}
        {InnerData?.couponLabelDesc && (
          <span className={styles.label}>{InnerData.couponLabelDesc}</span>
        )}
        {/* 描述 */}
        <span className={styles.name}>
          {InnerData.name}
        </span>
        <div className={styles["item-price"]}>{InnerData.minPrice}</div>
      </div>
    </div>
  )
}
export default GridViewItem
