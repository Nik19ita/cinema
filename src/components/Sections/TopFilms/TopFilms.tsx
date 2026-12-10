import useQueryTopFilms from "../../../hooks/QueryTopFilms";
import CardsList from "../../Common/CardsList/CardsList";
import "./TopFilms.scss";

const TopFilms = () => {
  const { data, isPending, isError, isFetching, refetch } = useQueryTopFilms();

  return (
    <section className="top-films">
      <h2 className="top-films__h2">Топ 10 фильмов</h2>
      {isPending && <p role="status">Загружаем фильмы…</p>}
      {isError && (
        <div role="alert">
          <p>Не удалось загрузить фильмы. Попробуйте ещё раз.</p>
          <button
            className="button-purple"
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Загружаем…" : "Повторить загрузку"}
          </button>
        </div>
      )}
      {data?.length === 0 && <p role="status">Список фильмов пока пуст.</p>}
      {data && data.length > 0 && (
        <CardsList
          list={data}
          listName="top-list"
          countCard={data.length}
        />
      )}
    </section>
  );
};

export default TopFilms;
