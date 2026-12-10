import { ImgHTMLAttributes, useState } from "react";
import placeholder from "../../../assets/img/poster-placeholder.svg";

type ImageWithFallbackProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "onError"
> & {
  src?: string | null;
  fallbackSrc?: string;
};

const ImageWithFallback = ({
  src,
  alt = "",
  fallbackSrc = placeholder,
  ...props
}: ImageWithFallbackProps) => {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const source = src?.trim() || "";
  const usePlaceholder = !source || source === failedSource;

  return (
    <img
      {...props}
      src={usePlaceholder ? fallbackSrc : source}
      alt={usePlaceholder && alt ? `${alt}: нет изображения` : alt}
      onError={usePlaceholder ? undefined : () => setFailedSource(source)}
    />
  );
};

export default ImageWithFallback;
