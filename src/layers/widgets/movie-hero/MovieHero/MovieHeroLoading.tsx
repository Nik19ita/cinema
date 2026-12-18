import { Button } from "@/layers/ui-kit";

interface MovieHeroLoadingProps {
  hasError?: boolean;
  onRetry?: () => void;
}

const MovieHeroLoading = ({
  hasError = false,
  onRetry,
}: MovieHeroLoadingProps) => (
  <div className="movie-hero__loading">
    {!hasError && (
      <span className="movie-hero__loading-spinner" aria-hidden="true" />
    )}
    <p className="movie-hero__loading-text" role="status">
      {hasError ? "Не удалось загрузить фильм" : "Подбираем фильм…"}
    </p>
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
