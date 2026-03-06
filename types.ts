
export type AspectRatio = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
export type ImageSize = "1K" | "2K" | "4K";

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
  model: string;
  aspectRatio: AspectRatio;
  isFavorite?: boolean;
}

export interface GenerationConfig {
  prompt: string;
  aspectRatio: AspectRatio;
  highQuality: boolean;
  imageSize: ImageSize;
  sourceImage?: string; // base64 for editing
}
