import { FC } from "react";
import clsx from "clsx";
import Email from "@/assets/img/email.svg?react";
import { Typography } from "@/layers/ui-kit";
import "./UserProfileField.scss";

interface UserProfileFieldProps {
  className: string;
  params: string;
  text: string;
}

const UserProfileField: FC<UserProfileFieldProps> = ({
  params,
  text,
  className,
}) => {
  return (
    <div className={clsx("user-profile-field", className)}>
      {className === "component-1" && (
        <div className="user-profile-field__circle">
          <Typography tag="span" variant="label">
            {text.split(" ")[0].split("")[0]}
            {text.split(" ")[1].split("")[0]}
          </Typography>
        </div>
      )}

      {className === "component-2" && (
        <div className="user-profile-field__circle">
          <Email />
        </div>
      )}
      <div className="user-profile-field__content">
        <Typography
          tag="span"
          variant="caption"
          className="user-profile-field__params"
        >
          {params}
        </Typography>
        <Typography
          tag="h3"
          variant="profile-title"
          className="user-profile-field__text"
        >
          {text}
        </Typography>
      </div>
    </div>
  );
};

export default UserProfileField;
