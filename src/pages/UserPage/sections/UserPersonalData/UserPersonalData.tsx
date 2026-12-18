import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IProfile } from "@/api/types/responses/Profile";
import { SignOutButton } from "@/layers/features/auth";
import { UserProfileField } from "@/pages/UserPage/sections/UserPersonalData/UserProfileField";
import "./UserPersonalData.scss";

const UserPersonalData = () => {
  const { data, isSuccess } = useApiQuery<IProfile>({
    queryKey: ["profile"],
    ...requests.profile,
    retry: 0,
  });
  if (isSuccess) {
    return (
      <div className="user-personal-data">
        <UserProfileField
          className="component-1"
          params="Имя Фамилия"
          text={`${data.name} ${data.surname}`}
        />
        <UserProfileField
          className="component-2"
          params="Электронная почта"
          text={data.email}
        />

        <SignOutButton />
      </div>
    );
  }
};

export default UserPersonalData;
