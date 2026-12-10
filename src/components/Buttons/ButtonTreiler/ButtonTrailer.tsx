import { FC, useState } from "react";
import { createPortal } from "react-dom";
import { useWhenOpenModal } from "../../../hooks/UseWhenOpenModal";
import Player from "../../Common/Player/Player";

interface IButtonTrailer {
  videoId: string;
  title: string;
}

const ButtonTrailer: FC<IButtonTrailer> = ({ videoId, title }) => {
  const [playerOpen, setPlayerOpen] = useState(false);
  const rootElement = document.getElementById("modal-root")!;
  useWhenOpenModal(playerOpen);

  const closePlayer = () => {
    setPlayerOpen(false);
  };

  return (
    <>
      <button className="button-purple" onClick={() => setPlayerOpen(true)}>
        Трейлер
      </button>

      {createPortal(
        <Player
          videoId={videoId}
          openPlayer={playerOpen}
          closePlayer={closePlayer}
          title={title}
        />,
        rootElement,
      )}
    </>
  );
};

export default ButtonTrailer;
