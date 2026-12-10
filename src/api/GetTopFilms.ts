import { IFilm } from "../type/Film";
import { BASE_URL } from "./Config";
import { validateResponse } from "./ValidateResponse";

export const getTopFilms = async (): Promise<IFilm[]> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${BASE_URL}/movie/top10`, {
      signal: controller.signal,
    });
    await validateResponse(response);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
};
