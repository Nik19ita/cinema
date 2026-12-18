import type { ImgHTMLAttributes } from "react";

export type ImageWithFallbackProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "onError"
> & {
  src?: string | null;
  fallbackSrc?: string;
  fallbackAlt?: string;
};
