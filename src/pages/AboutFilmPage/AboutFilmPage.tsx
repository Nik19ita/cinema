import { useParams } from "react-router-dom";
import { requests } from "@/api/request";
import { MovieHero } from "@/layers/widgets/movie-hero";
import { Button, Typography } from "@/layers/ui-kit";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { isFilm } from "@/layers/entities/movie";
import { IFilm } from "@/layers/entities/movie";
import { FilmDetails } from "@/pages/AboutFilmPage/sections/FilmDetails";
import "./AboutFilmPage.scss";

const AboutFilmPage = () => {
  const { movieId } = useParams();
  const movieIdNumber = Number(movieId);
  const { data, isSuccess, isError, isFetching, refetch } = useApiQuery<IFilm>({
    queryKey: ["movie", movieIdNumber],
    ...requests.movieById(movieIdNumber),
  });

  if (isSuccess && isFilm(data)) {
    return (
      <>
        <MovieHero movieId={movieIdNumber} />
        <FilmDetails film={data} />
      </>
    );
  }

  if (isError || (isSuccess && !isFilm(data))) {
    return (
      <main className="about-film-state" role="alert">
        <Typography tag="p" variant="message">
          Не удалось загрузить фильм. Попробуйте ещё раз.
        </Typography>
        <Button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Загружаем…" : "Повторить загрузку"}
        </Button>
      </main>
    );
  }

  return (
    <main className="about-film-state" role="status">
      <Typography tag="span" variant="caption">
        Загружаем фильм…
      </Typography>
    </main>
  );
};

export default AboutFilmPage;
