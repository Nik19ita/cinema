import { Dispatch, FC } from "react";
import { UseFormClearErrors, UseFormRegister } from "react-hook-form";
import AuthFieldType from "./types";
import { Input } from "@/layers/ui-kit";
import Email from "@/assets/img/email.svg?react";
import Name from "@/assets/img/name.svg?react";
import Surname from "@/assets/img/surname.svg?react";
import Password from "@/assets/img/password.svg?react";
import PasswordConfirm from "@/assets/img/password-confirm.svg?react";

const placeholderText: Record<AuthFieldType, string> = {
  email: "Электронная почта",
  name: "Имя",
  surname: "Фамилия",
  password: "Пароль",
  passwordConfirm: "Подтвердите пароль",
};

interface AuthFieldProps {
  type: AuthFieldType;
  autoComplete?: string;
  error?: string;
  setChangeInput: Dispatch<React.SetStateAction<boolean>>;
  changeInput: UseFormClearErrors<{
    email: string;
    password: string;
    passwordConfirm?: string;
    name?: string;
    surname?: string;
  }>;
  register:
    | UseFormRegister<{
        email: string;
        password: string;
        passwordConfirm?: string;
        name?: string;
        surname?: string;
      }>
    | UseFormRegister<{
        email: string;
        password: string;
        passwordConfirm: string;
        name: string;
        surname: string;
      }>;
}

const AuthField: FC<AuthFieldProps> = ({
  type,
  autoComplete,
  error,
  register,
  changeInput,
  setChangeInput,
}) => {
  const registration = register(type);
  const icons = {
    email: <Email />,
    name: <Name />,
    surname: <Surname />,
    password: <Password />,
    passwordConfirm: <PasswordConfirm />,
  };

  return (
    <Input
      icon={icons[type]}
      error={Boolean(error)}
      aria-label={placeholderText[type]}
      type={
        type === "email"
          ? "email"
          : type.includes("password")
            ? "password"
            : "text"
      }
      autoComplete={
        autoComplete ??
        (type === "email"
          ? "email"
          : type === "name"
            ? "given-name"
            : type === "surname"
              ? "family-name"
              : "new-password")
      }
      placeholder={placeholderText[type]}
      {...registration}
      onChange={(e) => {
        void registration.onChange(e);
        changeInput(type);
        setChangeInput(false);
      }}
    />
  );
};

export default AuthField;
