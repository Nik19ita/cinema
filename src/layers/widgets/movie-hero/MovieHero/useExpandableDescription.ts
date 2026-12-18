import { useEffect, useRef, useState } from "react";

const useExpandableDescription = (plot: string) => {
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [descriptionOverflow, setDescriptionOverflow] = useState(false);

  useEffect(() => {
    setDescriptionExpanded(false);
    const description = descriptionRef.current;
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
      const description = descriptionRef.current;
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
