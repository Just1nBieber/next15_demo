"use client"

import React, { useState, useRef } from "react"
import { message } from "antd"
import styles from "./favor.module.scss"
import IconStar from "@/components/iconStar/favorIcon"
import classNames from "classnames"

export default function Favor() {
  const [messageApi, contextHolder] = message.useMessage()
  const [isActive, setIsActive] = useState<boolean>(false)
  const lastClickTimeRef = useRef(0)

  const handleClick = () => {
    const now = Date.now()

    const interval = now - lastClickTimeRef.current

    lastClickTimeRef.current = now

    if (!isActive) {
      messageApi.open({
        type: "success",
        content: "收藏成功",
      })
      setIsActive(!isActive)
    }

    if (isActive) {
      messageApi.open({
        type: "success",
        content: "取消收藏成功",
      })
      setIsActive(!isActive)
    } else if (interval < 1000) {
      messageApi.open({
        type: "warning",
        content: "您已经收藏过该商品",
      })
    }
  }

  return (
    <>
      {contextHolder}
      <IconStar
        onClick={handleClick}
        className={classNames(styles.iconStart, isActive ? styles.active : "")}
      ></IconStar>
      <span onClick={handleClick}  className={classNames(styles.favor, isActive ? styles.act : "")}>收藏</span>
    </>
  )
}
