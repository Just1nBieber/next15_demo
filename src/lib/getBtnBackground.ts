// 文件路径: src/lib/getBackground.ts
import type { ImageInfo } from "src/app/api/background/route";

export const getBackgroundData = async (): Promise<ImageInfo[]> => {
  const res = await fetch("/api/background"); // (在客户端 fetch 相对路径)

  if (!res.ok) {
    throw new Error('Failed to fetch background data');
  }
  
  const data = await res.json();
  return data;
}


