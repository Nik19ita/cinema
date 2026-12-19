import { FC } from "react";
import clsx from "clsx";
import { useAppDispatch } from "@/store/hooks";
import { isOpenModal } from "@/store/slice";
import { Button } from "@/layers/ui-kit";
import "./OpenSignInButton.scss";

interface OpenSignInButtonProps {
  className?: string;
}

const OpenSignInButton: FC<OpenSignInButtonProps> = ({ className }) => {
  const dispatch = useAppDispatch();

  return (
    <Button
      variant="unstyled"
      className={clsx("open-sign-in-button", className)}
      onClick={() => dispatch(isOpenModal(true))}
    >
      Личный кабинет
    </Button>
  );
};

export default OpenSignInButton;
