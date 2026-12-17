import {useEffect, useState} from "react";
import {Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import AdminListFooter from "../components/AdminListFooter.tsx";
import Alert from "../components/Alert.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import Table from "../components/Table.tsx";
import {type ApiError, getAnsweredQuizzes, type IAnsweredQuiz, PAGE_SIZE} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import type {IRedirectState} from "../utils/redirect.ts";

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", {dateStyle: "long", timeStyle: "short"});

const formatScore = (score: number | null) =>
    score === null ? "Réponses envoyées" : `${score} point${score > 1 ? "s" : ""}`;

const History: () => React.JSX.Element = () => {
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState<Record<number, IAnsweredQuiz[]>>({});
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        getAnsweredQuizzes(page)
            .then(({quizzes}) => setPages((current) => ({...current, [page]: quizzes})))
            .catch((e: ApiError) => setError(e.message));
    }, [page, retry]);

    const quizzes = Object.values(pages).flat();
    const loading = !pages[page] && !error;

    return (
        <>
            {quizzes.length > 0 &&
                <Table columns={["Quiz", "Score", "Date"]} rows={quizzes.map((quiz) =>
                    [quiz.title, formatScore(quiz.score), DATE_FORMAT.format(new Date(quiz.answered_at))])}/>}
            <AdminListFooter error={error} loading={loading} hasMore={pages[page]?.length === PAGE_SIZE}
                             empty={quizzes.length === 0} emptyText="Vous n'avez encore répondu à aucun quiz."
                             onRetry={() => {
                                 setError("");
                                 setRetry(retry + 1);
                             }}
                             onMore={() => setPage(page + 1)}/>
        </>
    )
}

const ScoreHistory: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useOutletContext<ILayoutContext>();

    if (user === null) return <Navigate to={ROUTES.LOGIN} replace state={{from: location.pathname} satisfies IRedirectState}/>;

    return (
        <>
            <section className={"flex flex-wrap items-center justify-between gap-6"}>
                <PageTitle name="Historique des scores" description="Vos dernières tentatives, de la plus récente à la plus ancienne."/>
                <PurpleButton name="Retour au catalogue" onClick={() => navigate(ROUTES.HOME)}/>
            </section>
            {user && user.role !== "user" &&
                <Alert type="info" name="Historique réservé" message="Seuls les comptes utilisateur répondent aux quiz."/>}
            {user?.role === "user" && <History/>}
        </>
    )
}

export default ScoreHistory
