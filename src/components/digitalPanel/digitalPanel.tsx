import React from "react"
import styles from "./digitalPanel.module.scss"
import type { IDigitalData } from "src/lib/getSwiper"
import Image from "next/image"

interface PanelProps {
  digitalData: IDigitalData
}


const DigitalPanel: React.FC<PanelProps> = ({ digitalData }: PanelProps) => {
  return (
    <div className={styles["digital-panel"]}>
      <div className={styles["panel-left"]}>
        <div className={styles["info"]}>
          <Image src={digitalData.digitalIcon!} width={32} height={32} alt="dist-icon" className={styles["icon"]}></Image>
          <div className={styles["name"]}>{digitalData.name}</div>
        </div>
        <div className={styles["desc"]}>{digitalData.desc}</div>
        <a href="https://music.163.com/v/w/album/rank" className={styles["buy-now"]}>{digitalData.buyNow}</a>
      </div>
      <div className={styles["panel-right"]}>
        <Image src={digitalData.picStr1!}  width={100} height={100} className={styles["image1"]} alt="picture" ></Image>
        <Image src={digitalData.picStr2!}  width={120} height={120} className={styles["image2"]} alt="picture" ></Image>
        <i className={styles.image}></i>
      </div>
    </div>
  )
}


export default DigitalPanel