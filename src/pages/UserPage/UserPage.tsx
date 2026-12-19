import { UserNavigation } from "@/pages/UserPage/sections/UserNavigation";
import clsx from "clsx";
import { UserFavorites } from "@/pages/UserPage/sections/UserFavorites";
import { UserPersonalData } from "@/pages/UserPage/sections/UserPersonalData";
import "./UserPage.scss";

interface UserPageProps {
  section: "favorites" | "personal-data";
}

const UserPage = ({ section }: UserPageProps) => {
  return (
    <section className={clsx(`app-user-${section}`)}>
      <UserNavigation />
      {section === "favorites" ? <UserFavorites /> : <UserPersonalData />}
    </section>
  );
};

export default UserPage;
