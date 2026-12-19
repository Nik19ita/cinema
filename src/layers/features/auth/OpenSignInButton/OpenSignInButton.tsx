import { FC } from "react";
import clsx from "clsx";
import { useAppDispatch } from "@/store/hooks";
import { isOpenModal } from "@/store/slice";
import { Button, Typography } from "@/layers/ui-kit";
import "./OpenSignInButton.scss";

interface OpenSignInButtonProps {
  className?: string;
  onClick?: () => void;
}

const OpenSignInButton: FC<OpenSignInButtonProps> = ({
  className,
  onClick,
}) => {
  const dispatch = useAppDispatch();

  return (
    <Button
      variant="unstyled"
      className={clsx("open-sign-in-button", className)}
      onClick={() => {
        onClick?.();
        dispatch(isOpenModal(true));
      }}
    >
      <Typography tag="span" variant="nav-menu">
        Личный кабинет
      </Typography>
    </Button>
  );
};

export default OpenSignInButton;
