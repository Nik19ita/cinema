import type { IFilm } from "./types";

const isFilm = (value: unknown): value is IFilm => {
  if (typeof value !== "object" || value === null) return false;

  const film = value as Partial<IFilm>;
  return (
    typeof film.id === "number" &&
    Number.isFinite(film.id) &&
    typeof film.title === "string" &&
    film.title.trim().length > 0
  );
};

export default isFilm;
