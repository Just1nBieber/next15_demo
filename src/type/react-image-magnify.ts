declare module 'react-image-magnify' {
  import { ComponentType } from 'react'

  interface SmallImage {
    alt?: string
    isFluidWidth?: boolean
    src: string
    width?: number
    height?: number
  }

  interface LargeImage {
    src: string
    width: number
    height: number
  }

  interface ReactImageMagnifyProps {
    smallImage: SmallImage
    largeImage: LargeImage
    enlargedImageContainerDimensions?: {
      width?: string
      height?: string
    }
    isHintEnabled?: boolean
    shouldUsePositiveSpaceLens?: boolean
    [key: string]: unknown // 兜底
  }

  const ReactImageMagnify: ComponentType<ReactImageMagnifyProps>
  export default ReactImageMagnify
}
