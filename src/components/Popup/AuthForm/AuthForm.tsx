import { FC } from "react";
import Logo from "../../../assets/img/cinema.svg?react";
import { useAppSelector } from "../../../hooks/ReduxHook";
import Close from "../ClosePopup/ClosePopup";
import PopupType from "../PopupType/PopupType";
import "./AuthForm.scss";

interface IAuthForm {
  openPopup: boolean;
}

const AuthForm: FC<IAuthForm> = ({ openPopup }) => {
  const popupType = useAppSelector((state) => state.project.modal.typeModal);

  if (!openPopup) return null;

  return (
    <div className="popup">
      <div className="popup__container">
        <div className="popup__content">
          <Logo className="popup__logo" />
          <Close />
          <PopupType popupType={popupType} />
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
