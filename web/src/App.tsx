import {Suspense} from "react";
import {BrowserRouter, Route, Routes} from "react-router";
import {ROUTES} from "./utils/constants.ts";
import NotFound from "./pages/NotFound.tsx";

function App() {
  return (
    <Suspense fallback={<NotFound />}>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.HOME} element={<h1 className="text-red-500"> test </h1>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
