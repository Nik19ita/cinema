import type { ComponentPropsWithoutRef, ElementType, MouseEvent } from "react";
import { Loader } from "../Loader";
import type { ButtonProps } from "./types";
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
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    ["primary", "secondary"].includes(variant) && "button-purple",
    variant === "ghost" && "button-transparent",
    fullWidth && "ui-button--full-width",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = isLoading ? (
    <>
      <span className="ui-button__loading-label">{children}</span>
      {loadingIndicator ?? <Loader />}
    </>
  ) : (
    children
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
