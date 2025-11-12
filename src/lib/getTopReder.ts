import { cache } from "react"

// (使用上面修正后的类型定义)
export type ConfigKeyObject = Record<string, string>

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export interface IKeyword {
  code: number
  data: {
    id: number
    defaultKey: string
    configKey: ConfigKeyObject[]
  }
}

// 使用 React.cache 包装函数是最佳实践
export const getSearchKeyword = cache(async (): Promise<IKeyword> => {
  // 1. 移除不必要的 try...catch
  // async/await 会自动处理 Promise rejections
  const res = await fetch(BASE_URL + "/searchsuggest/get", {
    method: "GET",
    next: { revalidate: 3600 },
  })

  // 2. 必须检查 res.ok
  // fetch 不会因 4xx/5xx 错误而抛出异常
  if (!res.ok) {
    // 这将激活最近的 error.tsx 或 Error Boundary
    console.log(BASE_URL + "/searchsuggest/get", '🙂check')
    throw new Error("Failed to fetch search keyword")
  }

  // 3. 必须调用 .json() 方法并 await 它
  return res.json()
})
