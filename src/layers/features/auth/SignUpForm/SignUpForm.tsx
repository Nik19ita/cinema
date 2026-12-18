import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { requests } from "@/api/request";
import { useForm } from "react-hook-form";
import { z } from "zod";
import useApiMutation from "@/api/tanstack/useApiMutation";
import registerSchema from "./registerSchema";
import { Button, ErrorMessage } from "@/layers/ui-kit";
import { useAppDispatch } from "@/store/hooks";
import { changeModal } from "@/store/slice";
import { getAuthFieldError } from "../authErrors";
import { AuthField } from "../AuthField";
import type AuthFieldType from "../AuthField/types";
import IRegister from "@/api/types/requests/Register";

type CreateRegisterType = z.infer<typeof registerSchema>;

const SignUpForm = () => {
  const dispatch = useAppDispatch();
  const [changeInput, setChangeInput] = useState(false);

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<CreateRegisterType>({
    resolver: zodResolver(registerSchema),
    shouldFocusError: false,
  });

  const { mutate, isPending, isError } = useApiMutation<IRegister, void>({
    ...requests.register,
    method: "POST",
    body: (user) => user,
    onSuccess: () => dispatch(changeModal("succes")),
  });

  return (
    <>
      <form
        onSubmit={handleSubmit(({ email, password, name, surname }) => {
          mutate({ email, password, name, surname });
          setChangeInput(true);
        })}
      >
        {(
          [
            "email",
            "name",
            "surname",
            "password",
            "passwordConfirm",
          ] as AuthFieldType[]
        ).map((type) => (
          <AuthField
            key={type}
            type={type}
            error={errors[type]?.message}
            register={register}
            changeInput={clearErrors}
            setChangeInput={setChangeInput}
          />
        ))}

        <ErrorMessage
          className="error-errors"
          message={getAuthFieldError(errors)}
        />
        <ErrorMessage
          className="error-isError"
          message={
            isError && changeInput ? "Что-то пошло не так :(" : undefined
          }
        />

        <Button
          type="submit"
          fullWidth
          className="auth-submit"
          isLoading={isPending}
        >
          Создать аккаунт
        </Button>
      </form>

      <Button
        variant="ghost"
        className="button-center"
        onClick={() => dispatch(changeModal("login"))}
      >
        У меня есть пароль
      </Button>
    </>
  );
};

export default SignUpForm;
