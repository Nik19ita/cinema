import { Dispatch, FC, useState } from "react";
import { UseFormClearErrors, UseFormRegister } from "react-hook-form";
import fnPlaceholderText from "../../../helpers/GetPlaceholderText";
import typeInput from "../../../type/InputType";
import InputPopupType from "../InputPopupType/InputPopupType";
import "./InputPopup.scss";

interface IInputPopupProps {
  type: typeInput;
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

const InputPopup: FC<IInputPopupProps> = ({
  type,
  autoComplete,
  error,
  register,
  changeInput,
  setChangeInput,
}) => {
  const [value, setValue] = useState("");
  const [focus, setFocus] = useState(false);
  const registration = register(type);

  return (
    <div className="input-popup-block">
      <input
        className={`input-popup input-popup_${type} ${value && "value"} ${error && "error"} ${focus && !value && "focus"}`}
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
        placeholder={fnPlaceholderText(type)}
        value={value}
        onMouseEnter={() => setFocus(true)}
        onMouseLeave={() => setFocus(false)}
        {...registration}
        onChange={(e) => {
          void registration.onChange(e);
          changeInput(type);
          setValue(e.target.value);
          setChangeInput(false);
        }}
      />
      <InputPopupType type={type} />
    </div>
  );
};

export default InputPopup;
