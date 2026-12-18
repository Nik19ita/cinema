import { useEffect, useState } from "react";
import posterPlaceholder from "@/assets/img/poster-placeholder.svg";
import "./ImageWithFallback.scss";
import type { ImageWithFallbackProps } from "./types";

const ImageWithFallback = ({
  src,
  alt = "",
  className = "",
  fallbackSrc = posterPlaceholder,
  fallbackAlt,
  ...props
}: ImageWithFallbackProps) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  return (
    <img
      {...props}
      className={`card-img ${className}`.trim()}
      src={!src || failed ? fallbackSrc : src}
      alt={!src || failed ? fallbackAlt || alt : alt}
      onError={() => setFailed(true)}
    />
  );
};

export default ImageWithFallback;
