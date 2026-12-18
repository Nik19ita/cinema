import { useAppDispatch } from "@/store/hooks";
import { changeModal } from "@/store/slice";
import { Button } from "@/layers/ui-kit";
import "./RegistrationSuccess.scss";

const RegistrationSuccess = () => {
  const dispatch = useAppDispatch();

  return (
    <div className="success">
      <h2 className="success__h2">Регистрация завершена</h2>

      <p className="success__p">Используйте вашу электронную почту для входа</p>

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
