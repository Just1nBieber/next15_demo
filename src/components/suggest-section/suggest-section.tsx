"use client"
import React from "react"
import styles from "./suggest-section.module.scss"

const SPLIT_REGEX = /[，；。|！*\/]+/

interface TagSectionProps {
  // 允许 suggestWord 是 string，也可能是 undefined 或 null（以防万一）
  tagWord: string | undefined | null
  type: string
}

function TagSection({ tagWord, type }: TagSectionProps) {
  let TagList: string[] = []

  // 3. 安全检查：确保 suggestWord 是一个字符串
  if (typeof tagWord === "string") {
    // 4. 使用正确的正则表达式来分割
    TagList = tagWord.split(SPLIT_REGEX)
  }

  const cleanTagList = TagList.filter((word) => word.length > 0)

  return (
    <>
      {type === "typeGray" &&
        cleanTagList.map((word) => {
          return (
            <span key={word} className={styles.suggestWord}>
              {word}
            </span>
          )
        })}
      {type === "typeOrange" &&
        cleanTagList.map((word) => {
          return (
            <span key={word} className={styles.orange}>
              {word}
            </span>
          )
        })}
    </>
  )
}

export default TagSection
