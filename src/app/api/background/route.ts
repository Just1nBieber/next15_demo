// 文件路径: app/api/some-images/route.ts (你可以自己命名)

import { NextResponse } from "next/server";

// 1. (可选) 定义类型接口，让 TypeScript 帮你检查
export interface ImageInfo {
  type: string;
  bgUrl: string;
  textImg: string;
}

// 2. 这是你的“方案 B”数据
// 它的类型是 "一个键为 'bg_image'，值为 ImageInfo 数组的对象"
const BgImage: Record<string, ImageInfo[]> = {
  "bg_image": [
    // type 1 (在 /picture 文件夹)
    {
      type: "1",
      bgUrl: "/assets/picture/onePic.jpg",
      textImg: "/assets/picture/oneText.png" // ⬅️ 你截图里是 .png
    },
    // type 2 (在 /assets/picture 文件夹)
    {
      type: "2",
      bgUrl: "/assets/picture/twoPic.jpg", // ✅ 必须包含 "assets" 和 ".jpeg"
      textImg: "/assets/picture/twoText.png"   // ✅ 必须包含 "assets"
    },
    // type 3 (在 /picture 文件夹)
    {
      type: "3",
      bgUrl: "/assets/picture/threePic.jpg",
      textImg: "/assets/picture/threeText.png" // ⬅️ 你截图里是 .png
    },
  ]
}
// 3. (关键！) 导出 GET 函数
// 这是当用户访问 /api/some-images 时会运行的代码
export async function GET() {
  
  // 4. 从 BgImage 对象中，只返回那个数组
  // 这样客户端拿到的就是 [ ... ]，而不是 { "bg_image": [ ... ] }
  // 这通常更方便
  return NextResponse.json(BgImage.bg_image);
}
