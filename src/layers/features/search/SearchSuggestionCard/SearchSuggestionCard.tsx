import { FC } from "react";
import { Link } from "react-router-dom";
import posterPlaceholder from "@/assets/img/poster-placeholder.svg";
import { IFilm } from "@/layers/entities/movie";
import { ImageWithFallback, Typography } from "@/layers/ui-kit";
import { MovieMetadata } from "@/layers/entities/movie";
import "./SearchSuggestionCard.scss";

interface SearchSuggestionCardProps {
  film: IFilm;
}

const SearchSuggestionCard: FC<SearchSuggestionCardProps> = ({ film }) => {
  const { id, posterUrl, tmdbRating, releaseYear, genres, runtime } = film;
  return (
    <Link className="search-suggestion-card" to={`/movie/${id}`}>
      <ImageWithFallback
        className="search-suggestion-card__img"
        src={posterUrl}
        alt={film.title}
        fallbackSrc={posterPlaceholder}
        fallbackAlt={`${film.title}: нет изображения`}
        loading="eager"
        fetchpriority="high"
      />

      <div className="search-suggestion-card__content">
        <MovieMetadata
          tmdbRating={tmdbRating}
          releaseYear={releaseYear}
          genres={genres}
          runtime={runtime}
          className="search-suggestion-card__movie-metadata"
          large="small-rating"
        />
        <Typography
          tag="span"
          variant="label"
          className="search-suggestion-card__title"
        >
          {film.title}
        </Typography>
      </div>
    </Link>
  );
};

export default SearchSuggestionCard;
