import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type TypographyTag = "h1" | "h2" | "h3" | "span" | "p";

export type TypographyVariantByTag = {
  h1: "hero-title";
  h2: "page-title" | "section-title";
  h3: "card-title" | "profile-title";
  span: "metadata" | "label" | "caption" | "button" | "nav-menu";
  p: "description" | "body" | "nav-menu" | "message";
};

type TypographyOptions = {
  children?: ReactNode;
  className?: string;
};

export type TypographyProps = {
  [Tag in TypographyTag]: {
    tag: Tag;
    variant: TypographyVariantByTag[Tag];
  } & Omit<ComponentPropsWithoutRef<Tag>, keyof TypographyOptions | "as">;
}[TypographyTag] &
  TypographyOptions;
