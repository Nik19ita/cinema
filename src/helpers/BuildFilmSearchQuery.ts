export const buildFilmSearchQuery = (search: string): string =>
  new URLSearchParams({ title: search }).toString();
