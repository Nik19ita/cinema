import { FC } from "react";
import clsx from "clsx";
import Star from "@/assets/img/star.svg?react";
import getRatingColor from "./getRatingColor";
import { Typography } from "@/layers/ui-kit";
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
    <div className={clsx("movie-metadata", large, className)}>
      <Typography
        tag="span"
        variant="metadata"
        className="rating"
        style={
          hasRating
            ? { backgroundColor: getRatingColor(Math.floor(tmdbRating)) }
            : undefined
        }
      >
        <Star />
        {hasRating ? tmdbRating.toFixed(1) : "—"}
      </Typography>

      {releaseYear && (
        <Typography tag="span" variant="metadata">
          {releaseYear}
        </Typography>
      )}

      {genres?.[0] && (
        <Typography tag="span" variant="metadata">
          {genres[0]}
        </Typography>
      )}

      {hasRuntime && (
        <Typography tag="span" variant="metadata">
          {`${Math.floor(runtime / 60)} ч ${runtime % 60} мин`}
        </Typography>
      )}
    </div>
  );
};

export default MovieMetadata;
