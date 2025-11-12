"use client"
import { useEffect, useState } from "react"
import ReactImageMagnify from "react-image-magnify"
import NextImage from "next/image"

interface ProductImageProps {
  src: string
  alt?: string
  zoomSrc?: string
  isActive: boolean
}

// 1. content-box
const SMALL_IMAGE_DISPLAY_SIZE = 410

export default function ProductImage({
  src,
  alt,
  zoomSrc,
  isActive,
}: ProductImageProps) {
  // 我们仍然需要大图的 *真实* 尺寸
  const [largeDimensions, setLargeDimensions] = useState({
    width: 0,
    height: 0,
  })

  useEffect(() => {
    setLargeDimensions({ width: 0, height: 0 });
    const img = new Image()
    img.src = zoomSrc || src
    img.onload = () => {
      setLargeDimensions({
        width: img.naturalWidth,
        height: img.naturalHeight,
      })
    }
  }, [src, zoomSrc])

  // 2. 检查逻辑更新：
  // 只要 largeDimensions.width 还没拿到，或者幻灯片不是激活的
  // 我们就显示占位图
  if (!isActive || !largeDimensions.width) {
    return (
      // 保证占位图容器尺寸和真实组件一致
      <div
        style={{
          width: SMALL_IMAGE_DISPLAY_SIZE,
          height: SMALL_IMAGE_DISPLAY_SIZE,
          position: "relative",
        }}
      >
        <NextImage
          src={src}
          alt={alt || "photo"}
          fill
          style={{ objectFit: "cover" }}
          priority // 帮助激活的图片优先加载
        />
      </div>
    )
  }

  // 3. 渲染放大镜组件
  return (
    // 保证父容器尺寸和 smallImage 尺寸一致
    <div
      style={{
        width: SMALL_IMAGE_DISPLAY_SIZE,
        height: SMALL_IMAGE_DISPLAY_SIZE,
        position: "relative",
      }}
    >
      <ReactImageMagnify
        {...{
          smallImage: {
            alt: alt || "",
            // 4. 彻底删除 isFluidWidth
            // isFluidWidth: true,
            // 5. 明确设置 smallImage 的 *显示* 尺寸
            width: SMALL_IMAGE_DISPLAY_SIZE,
            height: SMALL_IMAGE_DISPLAY_SIZE,
            src: src,
          },
          // imageStyle: {
          //   objectFit: "cover", // 强制图片填满 410px 容器
          //   border: "none",
          //   boxShadow: "none",
          // },
          largeImage: {
            src: zoomSrc || src,
            // 6. largeImage 使用 *真实* 尺寸（来自 useEffect）
            width: largeDimensions.width,
            height: largeDimensions.height,
          },
          enlargedImagePortalId: "zoom-portal",
          enlargedImageContainerStyle: {
            background: "#fff", // 必须：确保注入的图片有不透明的背景
            zIndex: 9999, // 这会应用在 Portal 内部，保持高 z-index
            overflow: "hidden",
            pointerEvents: "auto"
          },
          lensStyle: {
            backgroundColor: "rgba(255,255,255,0.4)" // 更亮的半透明白色
          },
          // ✅ 关键修改：使用 enlargedImageStyle 来直接样式化里面的 <img>
          isHintEnabled: false,
        }}
      />
    </div>
  )
}
