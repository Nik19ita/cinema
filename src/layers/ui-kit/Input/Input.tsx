import { forwardRef } from "react";
import clsx from "clsx";
import type { InputProps } from "./types";
import "../Typography/Typography.scss";
import "./Input.scss";

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      icon,
      error = false,
      variant = "outlined",
      className = "",
      containerClassName = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div
        className={clsx(
          "ui-input-control",
          `ui-input-control--${variant}`,
          containerClassName,
        )}
      >
        <input
          {...props}
          ref={ref}
          className={clsx(
            "ui-input",
            "typography",
            "typography--p-body",
            className,
          )}
          aria-invalid={error || props["aria-invalid"] || undefined}
        />
        {icon && (
          <span className="ui-input__icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
