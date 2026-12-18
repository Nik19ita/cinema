import { FC } from "react";
import Star from "@/assets/img/star.svg?react";
import getRatingColor from "./getRatingColor";
import "./MovieMetadata.scss";

interface MovieMetadataProps {
  tmdbRating?: number;
  releaseYear?: number;
  genres?: Array<string>;
  runtime?: number;
  large: "big-rating" | "small-rating";
  className: string;
}

const MovieMetadata: FC<MovieMetadataProps> = ({
  tmdbRating,
  releaseYear,
  genres,
  className,
  runtime,
  large,
}) => {
  const hasRating =
    typeof tmdbRating === "number" && Number.isFinite(tmdbRating);
  const hasRuntime = typeof runtime === "number" && Number.isFinite(runtime);

  return (
    <div className={`movie-metadata ${large} ${className}`}>
      <span
        className="rating"
        style={
          hasRating
            ? { backgroundColor: getRatingColor(Math.floor(tmdbRating)) }
            : undefined
        }
      >
        <Star />
        {hasRating ? tmdbRating.toFixed(1) : "—"}
      </span>

      {releaseYear && <span>{releaseYear}</span>}

      {genres?.[0] && <span>{genres[0]}</span>}

      {hasRuntime && (
        <span>{`${Math.floor(runtime / 60)} ч ${runtime % 60} мин`}</span>
      )}
    </div>
  );
};

export default MovieMetadata;
