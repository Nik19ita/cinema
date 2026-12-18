import { FieldErrors } from "react-hook-form";

type AuthFieldErrors = FieldErrors<{
  password: string;
  passwordConfirm: string;
  email: string;
  name: string;
  surname: string;
}>;

export default AuthFieldErrors;
