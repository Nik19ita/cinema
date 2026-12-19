import { GenreCard } from "@/pages/GenresPage/sections/GenresList/GenreCard";
import { Typography } from "@/layers/ui-kit";
import "./GenresList.scss";

const GenresList = () => {
  const genres = [
    ["drama", "Драма"],
    ["comedy", "Комедия"],
    ["crime", "Детектив"],
    ["family", "Семейное"],
    ["history", "Историческое"],
    ["thriller", "Триллер"],
    ["fantasy", "Фантастика"],
    ["action", "Приключения"],
  ];

  return (
    <section className="genres-page">
      <Typography tag="h2" variant="page-title" className="genres-page__h2">
        Жанры фильмов
      </Typography>
      <div className="genres-page__cards-list">
        {genres.map((genre, index) => (
          <GenreCard
            genreNameEng={genre[0]}
            genreNameRus={genre[1]}
            key={`genre-card-${index}`}
          />
        ))}
      </div>
    </section>
  );
};

export default GenresList;
