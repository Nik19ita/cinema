import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { requests } from "@/api/request";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAppDispatch } from "@/store/hooks";
import useApiMutation from "@/api/tanstack/useApiMutation";
import { changeModal, isOpenModal } from "@/store/slice";
import loginSchema from "./loginSchema";
import ILogin from "@/api/types/requests/Login";
import { Button, ErrorMessage } from "@/layers/ui-kit";
import { getAuthFieldError } from "../authErrors";
import { AuthField } from "../AuthField";

type CreateLoginType = z.infer<typeof loginSchema>;

const SignInForm = () => {
  const dispatch = useAppDispatch();
  const [changeInput, setChangeInput] = useState(false);

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<CreateLoginType>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending, isError } = useApiMutation<ILogin, void>({
    ...requests.login,
    method: "POST",
    body: (credentials: CreateLoginType) => credentials,
    invalidateQueryKeys: [["profile"]],
    onSuccess: () => dispatch(isOpenModal(false)),
  });

  return (
    <>
      <form
        onSubmit={handleSubmit(({ email, password }) => {
          mutate({ email, password });
          setChangeInput(true);
        })}
      >
        <AuthField
          type="email"
          autoComplete="username"
          error={errors?.email?.message}
          register={register}
          changeInput={clearErrors}
          setChangeInput={setChangeInput}
        />

        <AuthField
          type="password"
          autoComplete="current-password"
          error={errors?.password?.message}
          register={register}
          changeInput={clearErrors}
          setChangeInput={setChangeInput}
        />

        <Button
          type="submit"
          fullWidth
          className="auth-submit"
          isLoading={isPending}
        >
          Войти
        </Button>

        <ErrorMessage
          className="error-errors"
          message={getAuthFieldError(errors)}
        />
        <ErrorMessage
          className="error-isError"
          message={
            isError && changeInput ? "Неверный логин или пароль" : undefined
          }
        />
      </form>

      <Button
        variant="ghost"
        className="button-center"
        onClick={() => dispatch(changeModal("register"))}
      >
        Регистрация
      </Button>
    </>
  );
};

export default SignInForm;
