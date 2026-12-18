const getRatingColor = (rating: number): string => {
  if (rating >= 8) return "rgba(165, 148, 0, 1)";
  if (rating >= 7) return "rgba(48, 142, 33, 1)";
  if (rating >= 4) return "rgba(119, 119, 119, 1)";
  return "rgba(200, 32, 32, 1)";
};

export default getRatingColor;
