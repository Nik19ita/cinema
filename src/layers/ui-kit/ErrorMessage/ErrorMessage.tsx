import type { ErrorMessageProps } from "./types";
import clsx from "clsx";
import { Typography } from "../Typography";
import "./ErrorMessage.scss";

const ErrorMessage = ({
  message,
  className = "",
  ...props
}: ErrorMessageProps) => {
  if (!message) return null;

  return (
    <span
      role="alert"
      {...props}
      className={clsx("ui-error-message", className)}
    >
      <Typography tag="span" variant="caption">
        {message}
      </Typography>
    </span>
  );
};

export default ErrorMessage;
