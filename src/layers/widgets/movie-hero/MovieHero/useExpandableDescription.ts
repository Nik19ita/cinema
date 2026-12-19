import { useEffect, useRef, useState } from "react";

const useExpandableDescription = (plot: string) => {
  const descriptionRef = useRef<HTMLDivElement>(null);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [descriptionOverflow, setDescriptionOverflow] = useState(false);

  useEffect(() => {
    setDescriptionExpanded(false);
    const description = descriptionRef.current?.querySelector("p") ?? null;
    if (!description) return;
    const measure = () =>
      setDescriptionOverflow(
        description.scrollHeight > description.clientHeight + 1,
      );
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [plot]);

  useEffect(() => {
    if (!descriptionExpanded && descriptionRef.current) {
      const description = descriptionRef.current.querySelector("p");
      if (!description) return;
      setDescriptionOverflow(
        description.scrollHeight > description.clientHeight + 1,
      );
    }
  }, [descriptionExpanded]);

  return {
    descriptionRef,
    descriptionExpanded,
    descriptionOverflow,
    setDescriptionExpanded,
  };
};

export default useExpandableDescription;
