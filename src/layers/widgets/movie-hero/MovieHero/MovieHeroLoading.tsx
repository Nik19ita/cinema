import { Button, Typography } from "@/layers/ui-kit";

interface MovieHeroLoadingProps {
  hasError?: boolean;
  onRetry?: () => void;
}

const MovieHeroLoading = ({
  hasError = false,
  onRetry,
}: MovieHeroLoadingProps) => (
  <div className="movie-hero__loading">
    <Typography
      tag="p"
      variant="message"
      className="movie-hero__loading-text"
      role="status"
    >
      {hasError ? "Не удалось загрузить фильм" : "Подбираем фильм…"}
    </Typography>
    {hasError && (
      <Button
        variant="unstyled"
        className="movie-hero__retry"
        onClick={onRetry}
      >
        Попробовать ещё раз
      </Button>
    )}
  </div>
);

export default MovieHeroLoading;
