import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm, MovieCardList } from "@/layers/entities/movie";
import { Button, Typography } from "@/layers/ui-kit";
import "./TopFilms.scss";

const TopFilms = () => {
  const { data, isPending, isError, isFetching, refetch } = useApiQuery<
    IFilm[]
  >({
    queryKey: ["get-top-films"],
    ...requests.topMovies,
    retry: 1,
  });

  return (
    <section className="top-films">
      <Typography tag="h2" variant="page-title" className="top-films__h2">
        Топ 10 фильмов
      </Typography>
      {isPending && (
        <Typography tag="p" variant="message" role="status">
          Загружаем фильмы…
        </Typography>
      )}
      {isError && (
        <div role="alert">
          <Typography tag="p" variant="message">
            Не удалось загрузить фильмы. Попробуйте ещё раз.
          </Typography>
          <Button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Загружаем…" : "Повторить загрузку"}
          </Button>
        </div>
      )}
      {data?.length === 0 && (
        <Typography tag="p" variant="message" role="status">
          Список фильмов пока пуст.
        </Typography>
      )}
      {data && data.length > 0 && <MovieCardList list={data} />}
    </section>
  );
};

export default TopFilms;
