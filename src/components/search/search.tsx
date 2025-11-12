"use client"

import classNames from "classnames"

import styles from "./search.module.scss"
import { useEffect, useState } from "react"
import type { IKeyword } from "src/lib/getTopReder"

interface SearchProps {
  hotKeyword: IKeyword
}

export default function Search({ hotKeyword }: SearchProps) {
  const [inputFocus, setInputFocus] = useState<boolean>(false)
    const [placeholder, setPlaceholder] = useState("不由自主恍恍惚惚, 又走回头路——流沙");

  function handleInputFocus(choice: boolean) {
    setInputFocus(choice)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      setInputFocus(false);
    }
  }

  function handleItemClick(keyword: string) {
    setPlaceholder(keyword);
  }

  return (
    <div className={styles.search}>
      <div className={classNames(styles["search-bg"])}>
        <input
          type="text"
          className={styles.input}
          placeholder={placeholder}
          onFocus={() => handleInputFocus(true)}
          onBlur={() => handleInputFocus(false)}
          onKeyDown={(e) => handleKeyDown(e as React.KeyboardEvent<HTMLInputElement>)}
        />
      </div>
      <div
        className={classNames(
          styles["search-panel"],
          inputFocus ? styles.show : styles.hide
        )}
      >
        <div className={styles.shadow}></div>
        <h2>热门搜索</h2>
        <ul>
          {hotKeyword.data.configKey.map((item) => {
            const keyName = Object.keys(item)[0]
            return (
              <li key={keyName}
                  onMouseDown={() => handleItemClick(item[keyName])}
              >
                {item[keyName]}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
