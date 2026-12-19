import { FC } from "react";
import { Link } from "react-router-dom";
import { Typography } from "@/layers/ui-kit";
import actionImage from "@/assets/img/genres/action.png";
import comedyImage from "@/assets/img/genres/comedy.png";
import crimeImage from "@/assets/img/genres/crime.png";
import dramaImage from "@/assets/img/genres/drama.png";
import familyImage from "@/assets/img/genres/family.png";
import fantasyImage from "@/assets/img/genres/fantasy.png";
import historyImage from "@/assets/img/genres/history.png";
import thrillerImage from "@/assets/img/genres/thriller.png";
import "./GenreCard.scss";

const genreImages: Record<string, string> = {
  action: actionImage,
  comedy: comedyImage,
  crime: crimeImage,
  drama: dramaImage,
  family: familyImage,
  fantasy: fantasyImage,
  history: historyImage,
  thriller: thrillerImage,
};

interface IGenreCard {
  genreNameEng: string;
  genreNameRus: string;
}

const GenreCard: FC<IGenreCard> = ({ genreNameEng, genreNameRus }) => {
  return (
    <Link
      className="genre-card"
      to={`${genreNameEng}`}
      state={{ genreNameEng: genreNameEng, genreNameRus: genreNameRus }}
    >
      {genreImages[genreNameEng] && (
        <div className="genre-card__image-wrapper">
          <img
            className="genre-card__image"
            src={genreImages[genreNameEng]}
            alt=""
            loading="eager"
            fetchpriority="high"
          />
        </div>
      )}
      <Typography tag="h3" variant="card-title" className="genre-card__name">
        {genreNameRus}
      </Typography>
    </Link>
  );
};

export default GenreCard;
