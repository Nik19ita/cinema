import { NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IProfile } from "@/api/types/responses/Profile";
import { OpenSignInButton } from "../OpenSignInButton";
import { Loader, Typography } from "@/layers/ui-kit";
import "./AccountEntry.scss";

type AccountEntryProps = {
  mobileMenu?: boolean;
  onSignInClick?: () => void;
};

const AccountEntry = ({
  mobileMenu = false,
  onSignInClick,
}: AccountEntryProps) => {
  const { pathname } = useLocation();
  const onAccountPage =
    pathname === "/user-favorites" || pathname === "/user-personal-data";
  const { isFetching, isSuccess } = useApiQuery<IProfile>({
    queryKey: ["profile"],
    ...requests.profile,
    retry: 0,
  });

  return (
    <div className="account-entry">
      {isFetching ? (
        <Loader />
      ) : isSuccess ? (
        <NavLink
          className={clsx(
            "user",
            mobileMenu && "header__link",
            onAccountPage && "active",
          )}
          to="/user-favorites"
        >
          <Typography tag="p" variant="nav-menu">
            Личный кабинет
          </Typography>
        </NavLink>
      ) : (
        <OpenSignInButton onClick={onSignInClick} />
      )}
    </div>
  );
};

export default AccountEntry;
