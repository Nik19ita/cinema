/// <reference types="vite/client" />

import "react";

declare module "react" {
  // The generic parameter must match React's existing image attribute interface.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ImgHTMLAttributes<T> {
    fetchpriority?: "high" | "low" | "auto";
  }
}
