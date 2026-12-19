import { NavLink } from "react-router-dom";
import AsLike from "@/assets/img/aslike.svg?react";
import Name from "@/assets/img/name.svg?react";
import { Typography } from "@/layers/ui-kit";
import "./UserNavigation.scss";

const UserNavigation = () => {
  return (
    <div className="user-page">
      <Typography tag="h2" variant="page-title" className="user-page__h2">
        Мой аккаунт
      </Typography>

      <div className="user-page__links">
        <NavLink to="/user-favorites" className="user-page__navlink">
          <AsLike />
          <Typography tag="p" variant="nav-menu">
            Избранные фильмы
          </Typography>
        </NavLink>

        <NavLink to="/user-personal-data" className="user-page__navlink">
          <Name />
          <Typography tag="p" variant="nav-menu">
            Настройка аккаунта
          </Typography>
        </NavLink>
      </div>
    </div>
  );
};

export default UserNavigation;
