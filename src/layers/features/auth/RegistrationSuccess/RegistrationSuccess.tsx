import { useAppDispatch } from "@/store/hooks";
import { changeModal } from "@/store/slice";
import { Button, Typography } from "@/layers/ui-kit";
import "./RegistrationSuccess.scss";

const RegistrationSuccess = () => {
  const dispatch = useAppDispatch();

  return (
    <div className="success">
      <Typography tag="h2" variant="section-title" className="success__h2">
        Регистрация завершена
      </Typography>

      <Typography tag="p" variant="body" className="success__p">
        Используйте вашу электронную почту для входа
      </Typography>

      <Button
        className="button-center"
        onClick={() => dispatch(changeModal("login"))}
      >
        Войти
      </Button>
    </div>
  );
};

export default RegistrationSuccess;
