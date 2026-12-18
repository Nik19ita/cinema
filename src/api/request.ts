export const requests = {
  movieByTitle: (title: string) => ({
    path: "/movie",
    searchParams: { title },
  }),
  movieByGenre: (genre: string) => ({
    path: "/movie",
    searchParams: { genre },
  }),
  movieById: (id: number) => ({ path: `/movie/${id}` }),
  randomMovie: { path: "/movie/random" },
  topMovies: { path: "/movie/top10" },
  profile: { path: "/profile" },
  favorites: { path: "/favorites" },
  favoriteById: (id: string) => ({ path: `/favorites/${id}` }),
  login: { path: "/auth/login" },
  logout: { path: "/auth/logout" },
  register: { path: "/user" },
};
