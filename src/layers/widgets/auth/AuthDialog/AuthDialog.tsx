import { createPortal } from "react-dom";
import Logo from "@/assets/img/cinema.svg?react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { changeModal, isOpenModal } from "@/store/slice";
import Close from "@/assets/img/close.svg?react";
import { Button } from "@/layers/ui-kit";
import useBodyScrollLock from "../../hooks/useBodyScrollLock";
import {
  SignInForm,
  SignUpForm,
  RegistrationSuccess,
} from "@/layers/features/auth";
import "./AuthDialog.scss";

const AuthDialog = () => {
  const dispatch = useAppDispatch();
  const { open, typeModal } = useAppSelector((state) => state.project.modal);
  useBodyScrollLock(open);
  const rootElement = document.getElementById("modal-root");
  const content = {
    login: <SignInForm />,
    register: <SignUpForm />,
    succes: <RegistrationSuccess />,
  };

  if (!open || !rootElement) return null;

  return createPortal(
    <div
      className="popup"
      role="dialog"
      aria-modal="true"
      aria-label="Авторизация"
    >
      <div className="popup__container">
        <div className="popup__content">
          <Logo className="popup__logo" />
          <Button
            variant="unstyled"
            className="popup-close"
            aria-label="Закрыть окно"
            onClick={() => {
              dispatch(isOpenModal(false));
              dispatch(changeModal("login"));
            }}
          >
            <Close />
          </Button>
          {content[typeModal]}
        </div>
      </div>
    </div>,
    rootElement,
  );
};

export default AuthDialog;
