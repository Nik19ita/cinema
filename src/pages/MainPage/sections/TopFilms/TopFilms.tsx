import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm, MovieCardList } from "@/layers/entities/movie";
import { Button } from "@/layers/ui-kit";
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
      <h2 className="top-films__h2">Топ 10 фильмов</h2>
      {isPending && <p role="status">Загружаем фильмы…</p>}
      {isError && (
        <div role="alert">
          <p>Не удалось загрузить фильмы. Попробуйте ещё раз.</p>
          <Button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Загружаем…" : "Повторить загрузку"}
          </Button>
        </div>
      )}
      {data?.length === 0 && <p role="status">Список фильмов пока пуст.</p>}
      {data && data.length > 0 && <MovieCardList list={data} />}
    </section>
  );
};

export default TopFilms;
