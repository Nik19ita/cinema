import type { InputHTMLAttributes, ReactNode } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  error?: boolean;
  variant?: "outlined" | "plain";
  containerClassName?: string;
};
