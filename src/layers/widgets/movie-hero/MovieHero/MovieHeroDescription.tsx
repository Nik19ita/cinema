import { Button, Typography } from "@/layers/ui-kit";
import clsx from "clsx";
import useExpandableDescription from "./useExpandableDescription";

interface MovieHeroDescriptionProps {
  plot: string;
  expandable: boolean;
}

const MovieHeroDescription = ({
  plot,
  expandable,
}: MovieHeroDescriptionProps) => {
  const {
    descriptionRef,
    descriptionExpanded,
    descriptionOverflow,
    setDescriptionExpanded,
  } = useExpandableDescription(plot);

  return (
    <div className="movie-hero__description" ref={descriptionRef}>
      <Typography
        tag="p"
        variant="description"
        className={clsx(
          "movie-hero__paragraf",
          descriptionExpanded && "movie-hero__paragraf--expanded",
        )}
      >
        {plot}
      </Typography>
      {expandable && (descriptionOverflow || descriptionExpanded) && (
        <Button
          variant="unstyled"
          className="movie-hero__description-toggle"
          aria-expanded={descriptionExpanded}
          onClick={() => setDescriptionExpanded((expanded) => !expanded)}
        >
          {descriptionExpanded ? "Свернуть" : "Подробнее"}
        </Button>
      )}
    </div>
  );
};

export default MovieHeroDescription;
