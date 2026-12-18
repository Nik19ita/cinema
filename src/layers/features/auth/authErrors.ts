import AuthFieldErrors from "./authErrorTypes";

export const getAuthFieldError = (errors: AuthFieldErrors) =>
  errors.email?.message ??
  errors.name?.message ??
  errors.surname?.message ??
  errors.password?.message ??
  errors.passwordConfirm?.message;
