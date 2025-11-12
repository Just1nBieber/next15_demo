"use client"
import React from "react";
import styles from "./section-title.module.scss";

interface SectionTitleProps {
  title: string
}

const sectionTitle: React.FC<SectionTitleProps> = ({ title } : SectionTitleProps) => {
  return (
     <div className={styles["section-title"]}>{title}</div>
  )
}

export default sectionTitle