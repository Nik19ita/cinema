import { requests } from "@/api/request";
import useApiQuery from "@/api/tanstack/useApiQuery";
import { IFilm } from "@/layers/entities/movie";
import { Spinner, Typography } from "@/layers/ui-kit";
import { SearchSuggestionCard } from "../SearchSuggestionCard";
import "./SearchSuggestions.scss";

interface SearchSuggestionsProps {
  search: string;
}

const SearchSuggestions = ({ search }: SearchSuggestionsProps) => {
  const { data, isSuccess, isFetching, isError } = useApiQuery<IFilm[]>({
    queryKey: ["film-search", search],
    ...requests.movieByTitle(search),
  });

  return (
    <div className="search-suggestions">
      {isFetching ? (
        <Spinner />
      ) : isError ? (
        <Typography
          tag="p"
          variant="message"
          className="search-suggestions__not-found"
        >
          Не удалось загрузить фильмы
        </Typography>
      ) : isSuccess && data.length === 0 ? (
        <Typography
          tag="p"
          variant="message"
          className="search-suggestions__not-found"
        >
          Ничего не найдено
        </Typography>
      ) : isSuccess && Array.isArray(data) ? (
        data
          .slice(0, 5)
          .map((film) => <SearchSuggestionCard film={film} key={film.id} />)
      ) : null}
    </div>
  );
};

export default SearchSuggestions;
