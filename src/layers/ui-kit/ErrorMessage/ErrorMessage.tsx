import type { ErrorMessageProps } from "./types";
import "./ErrorMessage.scss";

const ErrorMessage = ({
  message,
  className = "",
  ...props
}: ErrorMessageProps) => {
  if (!message) return null;

  return (
    <span role="alert" {...props} className={`ui-error-message ${className}`}>
      {message}
    </span>
  );
};

export default ErrorMessage;
