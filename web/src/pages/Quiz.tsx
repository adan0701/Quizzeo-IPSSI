import {useEffect, useState} from "react";
import {useNavigate, useOutletContext, useParams} from "react-router";
import Alert from "../components/Alert.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import Question from "../components/Question.tsx";
import RedButton from "../components/RedButton.tsx";
import TextArea from "../components/TextArea.tsx";
import TextButton from "../components/TextButton.tsx";
import {ApiError, getQuiz, type IPlayQuiz, submitQuiz} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import QuizNotFound from "./QuizNotFound.tsx";
import QuizUnavailable from "./QuizUnavailable.tsx";

const Quiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const {user, refreshUser} = useOutletContext<ILayoutContext>();
    const {token = ""} = useParams();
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

    const handleSubmit = async () => {
        if (quiz?.questions.some((question) => !answers[question.id]?.trim())) {
            setError(new ApiError("Répondez à toutes les questions avant d'envoyer.", 400));
            return;
        }
        setSending(true);
        setError(undefined);
        try {
            setResult(await submitQuiz(token, answers));
        } catch (e) {
            setError(e as ApiError);
            if ((e as ApiError).status === 401) refreshUser();
        }
        setSending(false);
    };

    if (user && user.role !== "user") {
        return <Alert type="info" name="Quiz réservé aux participants" message="Seuls les comptes utilisateur répondent aux quiz."/>;
    }
    if (error?.status === 404) return <QuizNotFound/>;
    if (error?.status === 403) return <QuizUnavailable/>;

    const scored = !!quiz?.questions.some((question) => question.points !== null);
    const total = quiz?.questions.reduce((sum, question) => sum + (question.points ?? 0), 0) ?? 0;
    const count = quiz?.questions.length ?? 0;

    if (quiz && result) {
        return (
            <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
                <section className={"w-full p-8 flex flex-col items-center gap-2 text-center bg-white border-2 border-[#8C73B4] rounded-[20px] shadow-[6px_6px_0_#DBD5E8]"}>
                    <p className={"text-base text-[#6F559B]"}>{quiz.title}</p>
                    {result.score === null
                        ? <p className={"font-bold text-[40px]/12"}>Réponses envoyées</p>
                        : <p className={"font-bold text-[56px]/16 lg:text-[72px]/20"}>{result.score} / {total}</p>}
                    {result.score === null &&
                        <p className={"text-lg font-normal text-[#5F566F]"}>Merci pour votre participation !</p>}
                </section>
                <div className={"flex flex-wrap gap-4"}>
                    <PurpleButton name="Voir mes réponses" onClick={() => navigate(ROUTES.MY_ANSWERS)}/>
                </div>
            </div>
        )
    }

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            {!quiz && !error && <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>}

            {quiz && <>
                <PageTitle name={quiz.title} description={scored
                    ? `${count} question${count > 1 ? "s" : ""}, une seule bonne réponse à chaque fois. Répondez à toutes les questions.`
                    : "Répondez à toutes les questions. Votre nom sera visible avec vos réponses."}/>

                {quiz.questions.map((question, index) => {
                    const answer = answers[question.id] ?? "";
                    const setAnswer = (value: string) => setAnswers({...answers, [question.id]: value});

                    if (question.type === "free") {
                        return (
                            <section key={question.id} className={"w-full p-6 flex flex-col gap-4 bg-white border border-[#E5E1ED] rounded-[20px]"}>
                                <p className={"text-sm text-[#6F559B]"}>Question {index + 1} sur {count}</p>
                                <h2 className={"text-xl text-[#231A35]"}>{question.label}</h2>
                                <TextArea label="Votre réponse" value={answer} onChange={setAnswer}/>
                            </section>
                        );
                    }

                    const choice = question.choices.findIndex((c) => String(c.id) === answer);
                    return <Question key={question.id} name={question.label} number={index + 1} total={count}
                                     choices={question.choices.map((c) => c.label)} answer={choice === -1 ? null : choice}
                                     onChange={(i) => setAnswer(String(question.choices[i].id))}/>;
                })}
            </>}

            {error && <Alert type="error" name={quiz ? "Réponses non envoyées" : "Impossible d'ouvrir ce quiz"} message={error.message}/>}

            <div className={"flex flex-wrap items-center gap-4"}>
                {quiz && <RedButton name={sending ? "Envoi..." : scored ? "Voir mon score" : "Envoyer mes réponses"}
                                    disabled={sending} onClick={handleSubmit}/>}
                {(scored || !quiz) && <TextButton name="Voir mes réponses" onClick={() => navigate(ROUTES.MY_ANSWERS)}/>}
            </div>
        </div>
    )
}

export default Quiz
