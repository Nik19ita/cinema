import { ImageWithFallback } from "@/layers/ui-kit";
import { FC } from "react";
import { Link } from "react-router-dom";
import "./MovieCard.scss";

interface MovieCardProps {
  url?: string | null;
  title?: string;
  id: number;
}

const MovieCard: FC<MovieCardProps> = ({ url, id, title }) => {
  return (
    <Link className="card" to={`/movie/${id}`}>
      <ImageWithFallback src={url} alt={title} />
    </Link>
  );
};

export default MovieCard;
