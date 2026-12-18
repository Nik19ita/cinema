import { FC, useState } from "react";
import { createPortal } from "react-dom";
import { TrailerPlayer } from "../TrailerPlayer";
import { Button } from "@/layers/ui-kit";
import useBodyScrollLock from "../../../widgets/hooks/useBodyScrollLock";

interface TrailerButtonProps {
  videoId: string;
}

const TrailerButton: FC<TrailerButtonProps> = ({ videoId }) => {
  const [playerOpen, setPlayerOpen] = useState(false);
  const rootElement = document.getElementById("modal-root")!;
  useBodyScrollLock(playerOpen);

  const closePlayer = () => {
    setPlayerOpen(false);
  };

  return (
    <>
      <Button onClick={() => setPlayerOpen(true)}>Трейлер</Button>

      {createPortal(
        <TrailerPlayer
          videoId={videoId}
          openPlayer={playerOpen}
          closePlayer={closePlayer}
        />,
        rootElement,
      )}
    </>
  );
};

export default TrailerButton;
