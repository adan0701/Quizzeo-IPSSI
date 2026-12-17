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
import MyAnswers from "./pages/MyAnswers.tsx";
import MyQuizzes from "./pages/MyQuizzes.tsx";
import QuizEditor from "./pages/QuizEditor.tsx";
import QuizResults from "./pages/QuizResults.tsx";
import Profile from "./pages/Profile.tsx";
import AdminGuard from "./components/AdminGuard.tsx";
import AdminUsers from "./pages/admin/AdminUsers.tsx";
import AdminQuizzes from "./pages/admin/AdminQuizzes.tsx";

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
            <Route path={ROUTES.MY_QUIZZES} element={<MyQuizzes />} />
            <Route path={ROUTES.QUIZ_EDITOR} element={<QuizEditor />} />
            <Route path={ROUTES.QUIZ_RESULTS} element={<QuizResults />} />
            <Route path={ROUTES.MY_ANSWERS} element={<MyAnswers />} />
            <Route path={ROUTES.PROFILE} element={<Profile />} />
            <Route element={<AdminGuard />}>
              <Route path={ROUTES.ADMIN_USERS} element={<AdminUsers />} />
              <Route path={ROUTES.ADMIN_QUIZZES} element={<AdminQuizzes />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
