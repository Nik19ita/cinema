import { NavLink, useLocation } from "react-router-dom";
import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IProfile } from "@/api/types/responses/Profile";
import { OpenSignInButton } from "../OpenSignInButton";
import { Loader } from "@/layers/ui-kit";
import "./AccountEntry.scss";

type AccountEntryProps = {
  mobileMenu?: boolean;
};

const AccountEntry = ({ mobileMenu = false }: AccountEntryProps) => {
  const { pathname } = useLocation();
  const onAccountPage =
    pathname === "/user-favorites" || pathname === "/user-personal-data";
  const { data, isFetching, isSuccess } = useApiQuery<IProfile>({
    queryKey: ["profile"],
    ...requests.profile,
    retry: 0,
  });

  return (
    <div className="account-entry">
      {mobileMenu && onAccountPage ? (
        <NavLink className="user active" to="/user-favorites">
          Личный кабинет
        </NavLink>
      ) : isFetching ? (
        <Loader />
      ) : isSuccess ? (
        <NavLink
          className={`user${onAccountPage ? " active" : ""}`}
          to="/user-favorites"
        >
          {mobileMenu ? "Личный кабинет" : data.name}
        </NavLink>
      ) : (
        <OpenSignInButton />
      )}
    </div>
  );
};

export default AccountEntry;
