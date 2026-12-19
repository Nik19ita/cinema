import type { ElementType } from "react";
import type { TypographyProps } from "./types";
import clsx from "clsx";
import "./Typography.scss";

const Typography = (props: TypographyProps) => {
  const { tag, variant, className = "", children, ...attributes } = props;
  const classes = clsx(
    "typography",
    `typography--${tag}-${variant}`,
    className,
  );
  const Component: ElementType = tag;

  return (
    <Component {...attributes} className={classes}>
      {children}
    </Component>
  );
};

export default Typography;
