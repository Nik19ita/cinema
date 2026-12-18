import { FC } from "react";
import Email from "@/assets/img/email.svg?react";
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
    <div className={`user-profile-field ${className}`}>
      {className === "component-1" && (
        <div className="user-profile-field__circle">
          {text.split(" ")[0].split("")[0]}
          {text.split(" ")[1].split("")[0]}
        </div>
      )}

      {className === "component-2" && (
        <div className="user-profile-field__circle">
          <Email />
        </div>
      )}
      <div className="user-profile-field__content">
        <span className="user-profile-field__params">{params}</span>
        <p className="user-profile-field__text">{text}</p>
      </div>
    </div>
  );
};

export default UserProfileField;
