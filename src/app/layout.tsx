// next15的方式
import { Metadata } from "next"
import Head from "@/components/head/head"
import Foot from "@/components/foot/foot"
import Initializer from "@/components/store-initializer/store-initializer.tsx"
import "normalize.css"
import "@/styles/globals.scss"

export const metadata: Metadata = {
  title: "云音乐商城 - 流沙--陶喆，现已上架",
  description: "音乐的力量",
}

type IProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: IProps) {
  return (
    <html lang="en">
      <body>
        <Head/>
        <Initializer/>
        {/* 使用 <main> 标签包裹主要页面内容是语义化的好习惯 */}
        <main>{ children }</main>
        <Foot/>
      </body>
    </html>
  )
}
