import { IFilm } from "../type/Film";
import { BASE_URL } from "./Config";
import { validateResponse } from "./ValidateResponse";
import { buildFilmSearchQuery } from "../helpers/BuildFilmSearchQuery";

export const getFilmsSearch = (search: string): Promise<IFilm[]> => {
  return fetch(`${BASE_URL}/movie?${buildFilmSearchQuery(search)}`)
    .then(validateResponse)
    .then((response) => response.json());
};
