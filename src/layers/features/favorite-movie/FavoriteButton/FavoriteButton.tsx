import { AnimatePresence, motion } from "framer-motion";
import { useAppSelector } from "@/store/hooks";
import useFavoriteMovie from "./useFavoriteMovie";
import Like from "@/assets/img/like.svg?react";
import AsLike from "@/assets/img/aslike.svg?react";
import { Button, Spinner, Typography } from "@/layers/ui-kit";
import "./FavoriteButton.scss";

interface ButtonLikeProps {
  id: number;
}

const FavoriteButton = ({ id }: ButtonLikeProps) => {
  const alertMessage = useAppSelector((state) => state.project.alertMessege);
  const { likeClick, isFavorite, isPending } = useFavoriteMovie(id);

  return (
    <div className="favorite-button">
      <Button
        variant="icon"
        className="favorite-button__button"
        onClick={likeClick}
        disabled={alertMessage}
        isLoading={isPending}
        loadingIndicator={<Spinner />}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite ? "Удалить из избранного" : "Добавить в избранное"
        }
      >
        {isFavorite ? <Like className="like" /> : <AsLike className="aslike" />}
      </Button>
      <AnimatePresence>
        {alertMessage && (
          <motion.div
            className="favorite-button__alert"
            role="alert"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "linear" }}
          >
            <Typography tag="span" variant="label">
              Войдите в профиль
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FavoriteButton;
