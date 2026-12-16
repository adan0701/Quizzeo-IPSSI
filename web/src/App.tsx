import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { ROUTES } from "./utils/constants.ts";
import Layout from "./components/Layout.tsx";
import NotFound from "./pages/NotFound.tsx";
import Home from "./pages/Home.tsx";
import Quiz from "./pages/Quiz.tsx";
import QuizNotFound from "./pages/QuizNotFound.tsx";

function App() {
  return (
    <Suspense fallback={<NotFound />}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path={ROUTES.QUIZ} element={<Quiz />} />
            <Route path={ROUTES.QUIZ_NOT_FOUND} element={<QuizNotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
