import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ButtonOptions = {
  variant?: "primary" | "secondary" | "ghost" | "icon" | "unstyled";
  isLoading?: boolean;
  loadingIndicator?: ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
};

export type ButtonProps<T extends ElementType = "button"> = ButtonOptions & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ButtonOptions | "as">;
