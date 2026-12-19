import type { FC } from "react";
import type { LoaderProps } from "./types";
import "./Loader.scss";
import clsx from "clsx";

const Loader: FC<LoaderProps> = ({ className }) => {
  return (
    <div className={clsx("loader", className)}>
      <div className="loader-item" />
      <div className="loader-item" />
      <div className="loader-item" />
    </div>
  );
};

export default Loader;
