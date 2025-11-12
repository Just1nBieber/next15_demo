"use client"

import { useRef, useEffect } from "react"
import { useItemStore } from "src/store/useItemStore"

// 这是一个只运行一次的组件，用来触发 store 的 action

function Initializer() {
  const initialized = useRef(false)

  // 在组件挂在的时候，调用fetchAllData
  useEffect(() => {
    if (!initialized.current) {
      useItemStore.getState().fetchAllData()
      initialized.current = true
    }
  }, []) //空依赖数组，确保只运行一次

  return null  // 这个组件不渲染任何UI
}

export default Initializer