import styles from "./head.module.scss"
import classNames from "classnames";
import Link from "next/link"
import Search from "../search/search";
import { getSearchKeyword } from "src/lib/getTopReder";



export default async function Head() {
  const hotKeywordData = await  getSearchKeyword()
  
  
  return (
    <div className={styles.navbar}>
      <div className={classNames('wrapper', styles.content)}>
        <div className={styles["content-left"]}>
          <Link href="/" className={styles.logo}></Link>
          <h1 className={styles.title}>云音乐商城 - 音乐购有趣</h1>
        </div>
        <div className={styles["content-right"]}>
          {/* 搜索组件 */}
          <Search hotKeyword={hotKeywordData}></Search>
          {/* 购物车 */}
          <div className={styles['right-cart']}>
            <Link href='/' className={styles.cart}>
              <span className={styles.count}>{99}</span>
            </Link>
          </div>
          <div className={styles['right-login']}>登录</div>
        </div>
      </div>
    </div>
  )
}
