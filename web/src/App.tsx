import {Suspense} from "react";
import {BrowserRouter, Route, Routes} from "react-router";
import {ROUTES} from "./utils/constants.ts";
import NotFound from "./pages/NotFound.tsx";
import Home from "./pages/Home.tsx";
import Quiz from "./pages/Quiz.tsx";

function App() {
  return (
    <Suspense fallback={<NotFound />}>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.QUIZ} element={<Quiz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
