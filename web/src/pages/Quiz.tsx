import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate, useOutletContext, useParams } from "react-router";
import Alert from "../components/Alert.tsx";
import type { ILayoutContext } from "../components/Layout.tsx";
import Question from "../components/Question";
import RedButton from "../components/RedButton";
import TextArea from "../components/TextArea.tsx";
import TextButton from "../components/TextButton";
import { type ApiError, getQuiz, type IPlayQuiz, submitQuiz } from "../utils/api.ts";
import { ROUTES } from "../utils/constants.ts";
import type { IRedirectState } from "../utils/redirect.ts";
import QuizNotFound from "./QuizNotFound.tsx";

const Quiz: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, refreshUser } = useOutletContext<ILayoutContext>();
    const { token = "" } = useParams();
    const [quiz, setQuiz] = useState<IPlayQuiz>();
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [result, setResult] = useState<{ score: number | null }>();
    const [error, setError] = useState<ApiError>();
    const [sending, setSending] = useState(false);

    useEffect(() => {
        getQuiz(token).then(setQuiz).catch((e: ApiError) => {
            setError(e);
            if (e.status === 401) refreshUser();
        });
    }, [token, refreshUser]);

    async function handleSubmit() {
        setSending(true);
        setError(undefined);
        try {
            setResult(await submitQuiz(token, answers));
        } catch (e) {
            setError(e as ApiError);
            if ((e as ApiError).status === 401) refreshUser();
        }
        setSending(false);
    }

    if (error?.status === 404) return <QuizNotFound />;
    if (error?.status === 401 && user === null) return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname } satisfies IRedirectState} />;

    const total = quiz?.questions.reduce((sum, question) => sum + (question.points ?? 0), 0);

    return (
        <div className={"flex flex-col gap-6 w-full max-w-3xl mx-auto px-4 py-6"}>
            {!quiz && !error && <p role="status">Chargement...</p>}
            {quiz && <h1>{quiz.title}</h1>}

            {quiz && !result && <>
                <p className={"text-lg font-normal text-[#5F566F]"}>Réponds à toutes les questions pour envoyer tes réponses.</p>
                {quiz.questions.map((question, index) => {
                    const answer = answers[question.id] ?? "";
                    const setAnswer = (value: string) => setAnswers({ ...answers, [question.id]: value });

                    if (question.type === "free") {
                        return (
                            <div key={question.id} className={"w-full p-6 flex flex-col gap-4 bg-white border border-[#E5E1ED] rounded-[20px]"}>
                                <p className={"text-sm text-[#6F559B]"}>Question {index + 1} sur {quiz.questions.length}</p>
                                <TextArea label={question.label} value={answer} onChange={setAnswer} />
                            </div>
                        );
                    }

                    const choice = question.choices.findIndex((c) => String(c.id) === answer);
                    return <Question key={question.id} name={question.label} number={index + 1} total={quiz.questions.length}
                        choices={question.choices.map((c) => c.label)} answer={choice === -1 ? null : choice}
                        onChange={(i) => setAnswer(String(question.choices[i].id))} />;
                })}
            </>}

            {error && <Alert type="error" name={quiz ? "Réponses non envoyées" : "Impossible d'ouvrir ce quiz"} message={error.message} />}
            {result && <Alert type="success" name="Réponses envoyées"
                message={result.score === null ? "Merci pour ta participation !" : `Ton score : ${result.score} sur ${total}`} />}

            <div className={"flex flex-wrap gap-4"}>
                {quiz && !result && <RedButton name={sending ? "Envoi..." : "Envoyer mes réponses"} disabled={sending} onClick={handleSubmit} />}
                <TextButton name={"Retour au catalogue"} onClick={() => navigate(ROUTES.HOME)} />
            </div>
        </div>
    )
}

export default Quiz;
