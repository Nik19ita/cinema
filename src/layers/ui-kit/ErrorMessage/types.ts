import type { HTMLAttributes, ReactNode } from "react";

export type ErrorMessageProps = HTMLAttributes<HTMLSpanElement> & {
  message?: ReactNode;
};
