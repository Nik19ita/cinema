import { useNavigate } from "react-router-dom";
import { requests } from "@/api/request";
import useApiMutation from "@/api/tanstack/useApiMutation";
import { Button } from "@/layers/ui-kit";

const SignOutButton = () => {
  const navigate = useNavigate();
  const { isPending, mutate } = useApiMutation<void, void>({
    ...requests.logout,
    method: "GET",
    invalidateQueryKeys: [["profile"], ["favorites-film"]],
    onSettled: () => navigate("/"),
  });

  return (
    <Button isLoading={isPending} onClick={() => mutate()}>
      Выйти из аккаунта
    </Button>
  );
};

export default SignOutButton;
