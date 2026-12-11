import { FC } from "react";
import { Link } from "react-router-dom";
import ImageWithFallback from "../ImageWithFallback/ImageWithFallback";
import "./CardFilm.scss";

interface ICardFilmProps {
  url?: string | null;
  title?: string;
  id: number;
  index?: number;
}

const CardFilm: FC<ICardFilmProps> = ({ url, id, index, title }) => {
  return (
    <Link className="card" to={`/movie/${id}`}>
      <ImageWithFallback
        className="card-img"
        src={url}
        alt={title || "Постер фильма"}
        loading="eager"
        fetchpriority="high"
        width={224}
        height={336}
      />
      {index !== undefined && <div className="number-card">{index + 1}</div>}
    </Link>
  );
};

export default CardFilm;
