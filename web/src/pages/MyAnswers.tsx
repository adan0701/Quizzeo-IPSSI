import {useOutletContext} from "react-router";
import AdminListFooter from "../components/AdminListFooter.tsx";
import Alert from "../components/Alert.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import Table from "../components/Table.tsx";
import {getAnsweredQuizzes, type IAnsweredQuiz} from "../utils/api.ts";
import {formatDate} from "../utils/labels.ts";
import {usePagedList} from "../utils/usePagedList.ts";

const loadAnswers = (page: number) => getAnsweredQuizzes(page).then(({quizzes}) => quizzes);

const formatResult = (quiz: IAnsweredQuiz) =>
    quiz.score === null ? "Envoyé" : `${quiz.score} / ${quiz.total_points ?? 0}`;

const AnswerTable: () => React.JSX.Element = () => {
    const list = usePagedList(loadAnswers);

    return (
        <>
            {list.items.length > 0 &&
                <Table columns={["Questionnaire", "Proposé par", "Date", "Résultat"]} rows={list.items.map((quiz) => [
                    quiz.title,
                    `${quiz.owner_first_name} ${quiz.owner_last_name}`,
                    formatDate(quiz.answered_at),
                    formatResult(quiz),
                ])}/>}
            <AdminListFooter error={list.error} loading={list.loading} hasMore={list.hasMore} empty={list.items.length === 0}
                             emptyText="Vous n'avez encore répondu à aucun questionnaire."
                             onRetry={list.retry} onMore={list.loadMore}/>
        </>
    );
};

const MyAnswers: () => React.JSX.Element = () => {
    const {user} = useOutletContext<ILayoutContext>();

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;

    return (
        <>
            <PageTitle name="Mes réponses"
                       description="Les questionnaires auxquels vous avez déjà répondu. Pour en ouvrir un nouveau, utilisez le lien reçu."/>
            {user.role === "user"
                ? <AnswerTable key={user.id}/>
                : <Alert type="info" name="Page réservée" message="Seuls les comptes utilisateur répondent aux questionnaires."/>}
        </>
    );
};

export default MyAnswers;
