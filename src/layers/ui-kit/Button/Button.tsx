import type { ComponentPropsWithoutRef, ElementType, MouseEvent } from "react";
import clsx from "clsx";
import { Loader } from "../Loader";
import type { ButtonProps } from "./types";
import { Typography } from "../Typography";
import "./Button.scss";

const Button = <T extends ElementType = "button">({
  as,
  variant = "primary",
  isLoading = false,
  loadingIndicator,
  disabled = false,
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps<T>) => {
  const isDisabled = disabled || isLoading;
  const classes = clsx(
    "ui-button",
    `ui-button--${variant}`,
    ["primary", "secondary"].includes(variant) && "button-purple",
    variant === "ghost" && "button-transparent",
    fullWidth && "ui-button--full-width",
    className,
  );

  const buttonChildren =
    typeof children === "string" || typeof children === "number" ? (
      <Typography tag="span" variant="button">
        {children}
      </Typography>
    ) : (
      children
    );

  const content = isLoading ? (
    <>
      <span className="ui-button__loading-label">{buttonChildren}</span>
      {loadingIndicator ?? <Loader />}
    </>
  ) : (
    buttonChildren
  );

  if (as && as !== "button") {
    // Dynamic JSX components require an uppercase variable.
    // eslint-disable-next-line local/value-naming
    const Component = as as ElementType;

    return (
      <Component
        {...props}
        className={classes}
        aria-busy={isLoading || undefined}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : props.tabIndex}
        onClick={
          isDisabled
            ? (event: MouseEvent) => event.preventDefault()
            : props.onClick
        }
      >
        {content}
      </Component>
    );
  }

  return (
    <button
      type="button"
      {...(props as ComponentPropsWithoutRef<"button">)}
      className={classes}
      aria-busy={isLoading || undefined}
      disabled={isDisabled}
    >
      {content}
    </button>
  );
};

export default Button;
