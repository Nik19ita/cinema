import { motion } from "framer-motion";
import { FC, useState } from "react";
import ReactPlayer from "react-player/youtube";
import Close from "../../../assets/img/close.svg?react";
import "./Player.scss";

interface IPlayer {
  openPlayer: boolean;
  closePlayer: () => void;
  videoId: string;
}

const Player: FC<IPlayer> = ({ openPlayer, closePlayer, videoId }) => {
  const [playing, setPlaying] = useState(false);

  const handleClose = () => {
    setPlaying(false);
    closePlayer();
  };

  return openPlayer ? (
    <motion.div
      className="player"
      key="Player"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="player__container">
        <div className="player__content">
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

          <Close className="player__close" onClick={handleClose} />
        </div>
      </div>
    </motion.div>
  ) : null;
};

export default Player;
