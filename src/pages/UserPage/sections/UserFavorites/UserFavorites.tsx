import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm } from "@/layers/entities/movie";
import { MovieCardList } from "@/layers/entities/movie";
import "./UserFavorites.scss";

const UserFavorites = () => {
  const { data, isSuccess } = useApiQuery<IFilm[]>({
    queryKey: ["favorites-film"],
    ...requests.favorites,
    refetchOnMount: "always",
    retry: 0,
  });

  if (isSuccess) {
    return (
      <MovieCardList
        list={data}
        listName="favorites-list"
        className="user-favorites-list"
        countCard={data.length}
      />
    );
  }
};

export default UserFavorites;
