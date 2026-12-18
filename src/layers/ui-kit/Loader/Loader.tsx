import type { FC } from "react";
import type { LoaderProps } from "./types";
import "./Loader.scss";

const Loader: FC<LoaderProps> = ({ className }) => {
  return (
    <div className={`loader ${className || ""}`}>
      <div className="loader-item" />
      <div className="loader-item" />
      <div className="loader-item" />
    </div>
  );
};

export default Loader;
