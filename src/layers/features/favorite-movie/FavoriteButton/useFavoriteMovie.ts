import { useCallback } from "react";
import { requests } from "@/api/request";
import useApiMutation from "@/api/tanstack/useApiMutation";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { changeAlertMessage } from "@/store/slice";
import { useAppDispatch } from "@/store/hooks";
import type { IFilm } from "@/layers/entities/movie";
import type { IProfile } from "@/api/types/responses/Profile";

const useFavoriteMovie = (id: number) => {
  const dispatch = useAppDispatch();
  const profile = useApiQuery<IProfile>({
    queryKey: ["profile"],
    ...requests.profile,
    retry: 0,
  });
  const favorites = useApiQuery<IFilm[]>({
    queryKey: ["favorites-film"],
    ...requests.favorites,
    refetchOnMount: "always",
    retry: 0,
  });
  const isFavorite = favorites.data?.some((film) => film.id === id) ?? false;
  const addFavoritesFilm = useApiMutation<{ id: string }, void, string>({
    ...requests.favorites,
    method: "POST",
    body: (filmId) => ({ id: filmId }),
    invalidateQueryKeys: [["favorites-film"]],
  });
  const removeFavoritesFilm = useApiMutation<void, void, string>({
    path: (id) => requests.favoriteById(id).path,
    method: "DELETE",
    invalidateQueryKeys: [["favorites-film"]],
  });

  const likeClick = useCallback(() => {
    if (!profile.isSuccess) {
      dispatch(changeAlertMessage(true));
      setTimeout(() => dispatch(changeAlertMessage(false)), 1000);
      return;
    }
    if (isFavorite) removeFavoritesFilm.mutate(id.toString());
    else addFavoritesFilm.mutate(id.toString());
  }, [
    addFavoritesFilm,
    removeFavoritesFilm,
    dispatch,
    id,
    isFavorite,
    profile.isSuccess,
  ]);

  return {
    likeClick,
    isFavorite,
    isPending:
      favorites.isFetching ||
      addFavoritesFilm.isPending ||
      removeFavoritesFilm.isPending,
  };
};

export default useFavoriteMovie;
