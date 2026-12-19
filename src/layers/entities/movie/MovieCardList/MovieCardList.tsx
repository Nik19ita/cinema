import { FC } from "react";
import clsx from "clsx";
import { MovieCard } from "../MovieCard";
import type { IFilm } from "../types";
import "./MovieCardList.scss";

interface MovieCardListProps {
  list: IFilm[];
  listName?: string;
  countCard?: number;
  className?: string;
}

const MovieCardList: FC<MovieCardListProps> = ({
  list,
  countCard = list.length,
  className = "",
}) => {
  return (
    <div className={clsx("movie-card-list", className)}>
      <div className="movie-card-list__content">
        {list.slice(0, countCard).map((film) => {
          return (
            <MovieCard
              url={film.posterUrl}
              title={film.title}
              id={film.id}
              key={film.title}
            />
          );
        })}
      </div>
    </div>
  );
};

export default MovieCardList;
