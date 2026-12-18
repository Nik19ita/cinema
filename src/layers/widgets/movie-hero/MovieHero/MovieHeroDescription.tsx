import { Button } from "@/layers/ui-kit";
import useExpandableDescription from "./useExpandableDescription";

const MovieHeroDescription = ({ plot }: { plot: string }) => {
  const {
    descriptionRef,
    descriptionExpanded,
    descriptionOverflow,
    setDescriptionExpanded,
  } = useExpandableDescription(plot);

  return (
    <div className="movie-hero__description">
      <p
        ref={descriptionRef}
        className={`movie-hero__paragraf${descriptionExpanded ? " movie-hero__paragraf--expanded" : ""}`}
      >
        {plot}
      </p>
      {(descriptionOverflow || descriptionExpanded) && (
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
