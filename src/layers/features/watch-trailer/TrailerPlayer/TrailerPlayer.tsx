import { motion } from "framer-motion";
import { FC, useState } from "react";
import ReactPlayer from "react-player/youtube";
import Close from "@/assets/img/close.svg?react";
import { Button } from "@/layers/ui-kit";
import "./TrailerPlayer.scss";

interface TrailerPlayerProps {
  openPlayer: boolean;
  closePlayer: () => void;
  videoId: string;
}

const TrailerPlayer: FC<TrailerPlayerProps> = ({
  openPlayer,
  closePlayer,
  videoId,
}) => {
  const [playing, setPlaying] = useState(false);

  const handleClose = () => {
    setPlaying(false);
    closePlayer();
  };

  return openPlayer ? (
    <motion.div
      className="trailer-player"
      role="dialog"
      aria-modal="true"
      aria-label="Трейлер"
      key="TrailerPlayer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      onClick={handleClose}
    >
      <div className="trailer-player__container">
        <div
          className="trailer-player__content"
          onClick={(event) => event.stopPropagation()}
        >
          <ReactPlayer
            width="100%"
            height="100%"
            url={`https://www.youtube.com/watch?v=${videoId}`}
            light={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            onClickPreview={() => setPlaying(true)}
            playing={playing}
            controls
            config={{
              playerVars: {
                autoplay: 0,
              },
            }}
          />

          <Button
            variant="unstyled"
            className="trailer-player__close"
            aria-label="Закрыть трейлер"
            onClick={handleClose}
          >
            <Close />
          </Button>
        </div>
      </div>
    </motion.div>
  ) : null;
};

export default TrailerPlayer;
