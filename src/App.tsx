import { Outlet, Route, Routes } from "react-router-dom";
import { Footer, Header } from "@/layers/widgets/navigation";
import { AuthDialog } from "@/layers/widgets/auth";
import useScrollToTop from "@/layers/widgets/hooks/useScrollToTop";
import {
  AboutFilmPage,
  GenrePage,
  GenresPage,
  MainPage,
  UserPage,
} from "@/pages";

const App = () => {
  useScrollToTop();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Header />
            <Outlet />
            <Footer />
            <AuthDialog />
          </>
        }
      >
        <Route index element={<MainPage />} />
        <Route path="genres" element={<GenresPage />} />
        <Route path="genres/:genre" element={<GenrePage />} />
        <Route path="movie/:movieId" element={<AboutFilmPage />} />
        <Route
          path="user-favorites"
          element={<UserPage section="favorites" />}
        />
        <Route
          path="user-personal-data"
          element={<UserPage section="personal-data" />}
        />
      </Route>
    </Routes>
  );
};

export default App;
