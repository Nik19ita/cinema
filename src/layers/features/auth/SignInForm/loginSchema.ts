import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Введите корректный адрес электронной почты"),
  password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
});

export default loginSchema;
