import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/layers/ui-kit";
import ArrowBack from "@/assets/img/arrowBack.svg?react";
import { MovieCardList } from "@/layers/entities/movie";
import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm } from "@/layers/entities/movie";
import "./GenrePage.scss";

const GenrePage = () => {
  const navigate = useNavigate();
  const [countFilmOnPage, setCountFilmOnPage] = useState(15);
  const {
    state: { genreNameEng, genreNameRus },
  } = useLocation();
  const { data, isSuccess } = useApiQuery<IFilm[]>({
    queryKey: ["genre-films", genreNameEng],
    ...requests.movieByGenre(genreNameEng),
  });
  const clickButton = () => setCountFilmOnPage(countFilmOnPage + 10);

  return (
    <section className="genre">
      <Button
        variant="unstyled"
        className="button-back"
        onClick={() => navigate(-1)}
      >
        <ArrowBack className="button-back__arrow-back" />
        <h2 className="button-back__h2">{genreNameRus}</h2>
      </Button>
      {isSuccess && (
        <>
          <MovieCardList
            className="genre__card-list"
            list={data}
            listName="genre-list"
            countCard={countFilmOnPage}
          />
          {data?.length <= countFilmOnPage || (
            <Button className="button-center" onClick={clickButton}>
              Показать еще
            </Button>
          )}
        </>
      )}
    </section>
  );
};

export default GenrePage;
