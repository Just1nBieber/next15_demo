"use client"

import React from "react"
import styles from './page.module.scss'

export default function DemoTest() {
  return (
    <nav className={styles["nav-bar"]}>
      <div className={styles["logo"]}>Logo</div>
      <div className={styles["links"]}>Links</div>
      <div className={styles["profile"]}>Profile</div>{" "}
    </nav>
  )
}
