import { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { ROUTES } from "./utils/constants.ts";
import Layout from "./components/Layout.tsx";
import NotFound from "./pages/NotFound.tsx";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";
import Quiz from "./pages/Quiz.tsx";
import QuizNotFound from "./pages/QuizNotFound.tsx";
import ShareQuiz from "./pages/ShareQuiz.tsx";
import CreateQuiz from "./pages/CreateQuiz.tsx";
import ScoreHistory from "./pages/ScoreHistory.tsx";
import UserDashboard from "./pages/UserDashboard.tsx";
import AdminGuard from "./components/AdminGuard.tsx";
import AdminUsers from "./pages/admin/AdminUsers.tsx";
import AdminQuizzes from "./pages/admin/AdminQuizzes.tsx";
import SchoolNotes from "./pages/SchoolNotes.tsx";
import DeactivatedQuiz from "./pages/DeactivatedQuiz.tsx";
import EnterpriseDashboard from "./pages/EnterpriseDashboard.tsx";

function App() {
  return (
    <Suspense fallback={<NotFound />}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.SIGNUP} element={<Signup />} />
            <Route path="*" element={<NotFound />} />
            <Route path={ROUTES.QUIZ} element={<Quiz />} />
            <Route path={ROUTES.QUIZ_NOT_FOUND} element={<QuizNotFound />} />
            <Route path={ROUTES.SHARE_QUIZ} element={<ShareQuiz />} />
            <Route path={ROUTES.CREATE_QUIZ} element={<CreateQuiz />} />
            <Route path={ROUTES.SCORE_HISTORY} element={<ScoreHistory />} />
            <Route path={ROUTES.DASHBOARD_QUIZ} element={<UserDashboard />} />
            <Route path={ROUTES.DEACTIVATED_QUIZ} element={<DeactivatedQuiz />} />
            <Route path={ROUTES.ENTERPRISE_DASHBOARD} element={<EnterpriseDashboard />} />
            <Route element={<AdminGuard />}>
              <Route path={ROUTES.ADMIN_USERS} element={<AdminUsers />} />
              <Route path={ROUTES.ADMIN_QUIZZES} element={<AdminQuizzes />} />
            </Route>
            <Route path={ROUTES.SCHOOL_NOTES} element={<SchoolNotes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
