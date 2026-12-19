import { FC, useState } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm } from "@/layers/entities/movie";
import Refetch from "@/assets/img/refetch.svg?react";
import backdropPlaceholder from "@/assets/img/backdrop-placeholder.svg";
import { FavoriteButton } from "@/layers/features/favorite-movie";
import { TrailerButton } from "@/layers/features/watch-trailer";
import { MovieMetadata, isFilm } from "@/layers/entities/movie";
import { Button, Spinner, Typography } from "@/layers/ui-kit";
import MovieHeroLoading from "./MovieHeroLoading";
import MovieHeroDescription from "./MovieHeroDescription";
import "./MovieHero.scss";

interface MovieHeroProps {
  movieId?: number;
}

const MovieHero: FC<MovieHeroProps> = ({ movieId }) => {
  const [readyImage, setReadyImage] = useState<string>();
  const { data, isError, refetch, isFetching } = useApiQuery<IFilm>({
    queryKey: ["movie", movieId ?? "random"],
    ...(movieId ? requests.movieById(movieId) : requests.randomMovie),
    refetchOnMount: false,
  });

  const imageKey = JSON.stringify([data?.id, data?.backdropUrl]);
  const isLoading =
    !movieId && (isFetching || (!!data && readyImage !== imageKey));
  const className = clsx(
    "movie-hero",
    !movieId && "movie-hero--fixed",
    movieId && "movie-hero--detail",
    isLoading && "movie-hero--loading",
  );

  if (isFilm(data)) {
    const {
      id,
      backdropUrl,
      tmdbRating,
      releaseYear,
      trailerYouTubeId,
      genres,
      runtime,
      title,
      plot,
    } = data;
    return (
      <section className={className} aria-busy={isLoading}>
        <div className="movie-hero__image-wrapper">
          <img
            key={imageKey}
            className="movie-hero__image"
            src={backdropUrl || backdropPlaceholder}
            alt=""
            loading="eager"
            fetchpriority={movieId ? undefined : "high"}
            onLoad={() => setReadyImage(imageKey)}
            onError={(event) => {
              if (
                event.currentTarget.src !==
                new URL(backdropPlaceholder, document.baseURI).href
              ) {
                event.currentTarget.src = backdropPlaceholder;
              }
            }}
          />
        </div>
        <div className="movie-hero__content">
          <MovieMetadata
            className="movie-hero__movie-metadata"
            tmdbRating={tmdbRating}
            releaseYear={releaseYear}
            genres={genres}
            runtime={runtime}
            large="big-rating"
          />
          <Typography tag="h1" variant="hero-title" className="movie-hero__h1">
            {title}
          </Typography>
          <MovieHeroDescription plot={plot ?? ""} expandable={!movieId} />
          <div className="movie-hero__block-buttons">
            {trailerYouTubeId && <TrailerButton videoId={trailerYouTubeId} />}
            {!movieId && (
              <Button as={Link} to={`/movie/${id}`} variant="secondary">
                О фильме
              </Button>
            )}

            <FavoriteButton id={id} />
            {!movieId && (
              <Button
                variant="icon"
                aria-label="Обновить фильм"
                onClick={() => void refetch()}
                isLoading={isLoading}
                loadingIndicator={<Spinner />}
              >
                <Refetch className="button-refetch__svg" />
              </Button>
            )}
          </div>
        </div>
        {isLoading && <MovieHeroLoading />}
      </section>
    );
  }

  if (!movieId) {
    return (
      <section className={className} aria-busy={isFetching}>
        <MovieHeroLoading
          hasError={(isError || (!!data && !isFilm(data))) && !isFetching}
          onRetry={() => void refetch()}
        />
      </section>
    );
  }
};

export default MovieHero;
