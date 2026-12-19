import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import searchIcon from "@/assets/img/svg-for-inputSearch.svg";
import Remove from "@/assets/img/remove.svg?react";
import { useAppSelector } from "@/store/hooks";
import { SearchSuggestions } from "../SearchSuggestions";
import { Button, Input } from "@/layers/ui-kit";
import "./MovieSearch.scss";

const MovieSearch = () => {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { key } = useLocation();
  const openModal = useAppSelector((state) => state.project.modal.open);
  const showSuggestions = value !== "" && isFocused && !openModal;

  useEffect(() => {
    setValue("");
    setIsFocused(false);
  }, [key, openModal]);

  return (
    <>
      {showSuggestions && (
        <Button
          variant="unstyled"
          className="search-input-backdrop"
          type="button"
          aria-label="Закрыть результаты поиска"
          onClick={() => setIsFocused(false)}
        />
      )}
      <div className="search-input-container">
        <Input
          variant="plain"
          icon={<img src={searchIcon} width={24} height={24} alt="" />}
          aria-label="Поиск фильмов"
          className="movie-search"
          type="text"
          placeholder="Поиск"
          value={value}
          onFocus={() => setIsFocused(true)}
          onChange={(e) => setValue(e.target.value)}
        />

        {showSuggestions && <SearchSuggestions search={value} />}
        {value !== "" && (
          <Button
            variant="unstyled"
            className="remove"
            aria-label="Очистить поиск"
            onClick={() => setValue("")}
          >
            <Remove />
          </Button>
        )}
      </div>
    </>
  );
};

export default MovieSearch;
