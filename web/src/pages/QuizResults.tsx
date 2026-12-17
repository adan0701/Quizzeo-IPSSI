import {useEffect, useState} from "react";
import {useNavigate, useOutletContext, useParams} from "react-router";
import Alert from "../components/Alert.tsx";
import Badge from "../components/Badge.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import StatCard from "../components/StatCard.tsx";
import Table from "../components/Table.tsx";
import {type ApiError, getEditorQuiz, getResults, type IEditorQuiz, type IResults} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {formatDateTime} from "../utils/labels.ts";
import QuizNotFound from "./QuizNotFound.tsx";

const NUMBER_FORMAT = new Intl.NumberFormat("fr-FR", {maximumFractionDigits: 1, useGrouping: false});

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;

const fullName = (person: { first_name: string, last_name: string }) => `${person.first_name} ${person.last_name}`;

const SchoolResults: (props: { results: IResults }) => React.JSX.Element = (props: { results: IResults }) => {
    const total = props.results.total_points ?? 0;
    const scores = props.results.participants.map((participant) => participant.score ?? 0);
    const average = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null;
    const best = scores.length ? Math.max(...scores) : null;

    return (
        <>
            <div className={"grid sm:grid-cols-3 gap-6"}>
                <StatCard name={scores.length > 1 ? "Élèves ont répondu" : "Élève a répondu"} value={scores.length}/>
                <StatCard name="Moyenne" value={average === null ? "-" : `${NUMBER_FORMAT.format(average)} / ${total}`}/>
                <StatCard name="Meilleure note" value={best === null ? "-" : `${best} / ${total}`}/>
            </div>
            {scores.length > 0
                ? <Table columns={["Élève", "Date", "Note"]} rows={props.results.participants.map((participant) => [
                    fullName(participant),
                    formatDateTime(participant.answered_at),
                    `${participant.score ?? 0} / ${total}`,
                ])}/>
                : <p className={"text-base font-normal text-[#5F566F]"}>Aucun élève n'a répondu à ce quiz.</p>}
        </>
    );
};

const SurveyResults: (props: { results: IResults, quiz: IEditorQuiz }) => React.JSX.Element =
    (props: { results: IResults, quiz: IEditorQuiz }) => {
        const [showParticipants, setShowParticipants] = useState(false);
        const participants = props.results.participants;

        return (
            <>
                {props.quiz.questions.map((question, index) => {
                    const choices = (props.results.choices ?? []).filter((choice) => choice.question_id === question.id);
                    const answers = (props.results.free_answers ?? []).filter((answer) => answer.question_id === question.id);
                    return (
                        <section key={question.id} className={"w-full p-6 flex flex-col gap-5 bg-white border border-[#E5E1ED] rounded-[20px]"}>
                            <div className={"flex flex-col gap-1"}>
                                <p className={"text-sm text-[#6F559B]"}>Question {index + 1}</p>
                                <h2 className={"text-xl text-[#231A35]"}>{question.label}</h2>
                            </div>
                            {question.type === "qcm" && choices.map((choice) =>
                                <div key={choice.choice_id} className={"flex flex-col gap-2"}>
                                    <div className={"flex flex-wrap items-center justify-between gap-3 text-base"}>
                                        <p>{choice.choice_label}</p>
                                        <p className={"font-normal text-[#5F566F]"}>
                                            {Math.round(choice.percentage)} % ({plural(choice.answers_count, "réponse")})
                                        </p>
                                    </div>
                                    <div className={"h-3 w-full rounded-full bg-[#DBD5E8] overflow-hidden"}>
                                        <div className={"h-full rounded-full bg-[#6F559B]"}
                                             style={{width: `${Math.min(100, Math.max(0, choice.percentage))}%`}}/>
                                    </div>
                                </div>)}
                            {question.type === "free" && (answers.length > 0
                                ? <Table columns={["Participant", "Réponse"]}
                                         rows={answers.map((answer) => [fullName(answer), answer.free_text])}/>
                                : <p className={"text-base font-normal text-[#5F566F]"}>Aucune réponse.</p>)}
                        </section>
                    );
                })}
                {participants.length > 0 &&
                    <div className={"flex"}>
                        <PurpleButton name={showParticipants ? "Masquer les participants" : `Voir les ${plural(participants.length, "participant")}`}
                                      onClick={() => setShowParticipants(!showParticipants)}/>
                    </div>}
                {showParticipants &&
                    <Table columns={["Participant", "Date"]}
                           rows={participants.map((participant) => [fullName(participant), formatDateTime(participant.answered_at)])}/>}
            </>
        );
    };

const Results: (props: { quizId: number, isSchool: boolean }) => React.JSX.Element = (props: { quizId: number, isSchool: boolean }) => {
    const navigate = useNavigate();
    const [data, setData] = useState<{ results: IResults, quiz: IEditorQuiz }>();
    const [error, setError] = useState<ApiError>();

    useEffect(() => {
        Promise.all([getResults(props.quizId), getEditorQuiz(props.quizId)])
            .then(([results, quiz]) => setData({results, quiz}))
            .catch(setError);
    }, [props.quizId]);

    if (error?.status === 404 || error?.status === 403) return <QuizNotFound/>;
    if (error) return <Alert type={error.status === 400 ? "info" : "error"} name="Résultats indisponibles" message={error.message}/>;
    if (!data) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;

    const count = data.results.participants.length;
    const description = props.isSchool
        ? "Notes des élèves"
        : count === 0 ? "Personne n'a répondu." : `${plural(count, "personne")} ${count > 1 ? "ont" : "a"} répondu.`;

    return (
        <>
            <div className={"flex flex-col items-start gap-4"}>
                <Badge name="Terminé"/>
                <section className={"w-full flex flex-wrap items-center justify-between gap-6"}>
                    <PageTitle name={data.results.title} description={description}/>
                    <PurpleButton name="Retour à mes quiz" onClick={() => navigate(ROUTES.MY_QUIZZES)}/>
                </section>
            </div>
            {props.isSchool
                ? <SchoolResults results={data.results}/>
                : <SurveyResults results={data.results} quiz={data.quiz}/>}
        </>
    );
};

const QuizResults: () => React.JSX.Element = () => {
    const {id = ""} = useParams();
    const {user} = useOutletContext<ILayoutContext>();
    const quizId = Number(id);

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (user.role !== "school" && user.role !== "enterprise") {
        return <Alert type="info" name="Page réservée" message="Seuls les comptes école et entreprise consultent des résultats."/>;
    }
    if (!/^\d+$/.test(id) || quizId <= 0) return <QuizNotFound/>;

    return <Results key={quizId} quizId={quizId} isSchool={user.role === "school"}/>;
};

export default QuizResults;
