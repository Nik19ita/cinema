import { FC } from "react";
import Email from "../../../assets/img/email.svg?react";
import Name from "../../../assets/img/name.svg?react";
import Password from "../../../assets/img/password.svg?react";
import PasswordConfirm from "../../../assets/img/password-confirm.svg?react";
import Surname from "../../../assets/img/surname.svg?react";
import typeInput from "../../../type/InputType";

interface IInputPopupTypeProps {
  type: typeInput;
}

const InputPopupType: FC<IInputPopupTypeProps> = ({ type }) => {
  switch (type) {
    case "email":
      return <Email />;
    case "name":
      return <Name />;
    case "surname":
      return <Surname />;
    case "password":
      return <Password />;
    case "passwordConfirm":
      return <PasswordConfirm />;
  }
};

export default InputPopupType;
