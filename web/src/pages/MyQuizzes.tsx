import {useState} from "react";
import {generatePath, useNavigate, useOutletContext} from "react-router";
import AdminListFooter from "../components/AdminListFooter.tsx";
import Alert from "../components/Alert.tsx";
import Badge from "../components/Badge.tsx";
import Dialog from "../components/Dialog.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import RedButton from "../components/RedButton.tsx";
import Table from "../components/Table.tsx";
import TextButton from "../components/TextButton.tsx";
import {type ApiError, getOwnedQuizzes, type IOwnedQuiz, setQuizStatus} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {STATUS_LABELS} from "../utils/labels.ts";
import {usePagedList} from "../utils/usePagedList.ts";

const loadQuizzes = (page: number) => getOwnedQuizzes(page).then(({quizzes}) => quizzes);

const CopyLinkButton: (props: { token: string }) => React.JSX.Element = (props: { token: string }) => {
    const [label, setLabel] = useState("Copier le lien");

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.origin + generatePath(ROUTES.QUIZ, {token: props.token}));
            setLabel("Lien copié");
        } catch {
            setLabel("Copie impossible");
        }
    };

    return <PurpleButton name={label} icon="copy" onClick={copy}/>;
};

const QuizTable: (props: { isSchool: boolean }) => React.JSX.Element = (props: { isSchool: boolean }) => {
    const navigate = useNavigate();
    const list = usePagedList(loadQuizzes);
    const [finishing, setFinishing] = useState<IOwnedQuiz | null>(null);
    const [actionError, setActionError] = useState("");
    const participants = props.isSchool ? "Les élèves" : "Les participants";

    const openEditor = (quiz: IOwnedQuiz) => navigate(generatePath(ROUTES.QUIZ_EDITOR, {id: String(quiz.id)}));

    const finish = async () => {
        if (!finishing) return;
        const quiz = finishing;
        setFinishing(null);
        try {
            await setQuizStatus(quiz.id, "finished");
            setActionError("");
            list.update((item) => item.id === quiz.id ? {...item, status: "finished"} : item);
        } catch (e) {
            setActionError((e as ApiError).message);
        }
    };

    const action = (quiz: IOwnedQuiz) => {
        if (quiz.status === "finished") {
            return <PurpleButton name={props.isSchool ? "Voir les notes" : "Voir les réponses"}
                                 onClick={() => navigate(generatePath(ROUTES.QUIZ_RESULTS, {id: String(quiz.id)}))}/>;
        }
        if (!quiz.is_active) return <PurpleButton name="Voir le quiz" onClick={() => openEditor(quiz)}/>;
        if (quiz.status === "draft") return <PurpleButton name="Continuer" onClick={() => openEditor(quiz)}/>;
        return (
            <div className={"flex flex-wrap items-center gap-2"}>
                <CopyLinkButton token={quiz.link_token}/>
                <TextButton name="Terminer" onClick={() => setFinishing(quiz)}/>
            </div>
        );
    };

    return (
        <>
            {actionError && <Alert type="error" name="Le quiz n'est pas terminé" message={actionError}/>}
            {list.items.filter((quiz) => !quiz.is_active).map((quiz) =>
                <Alert key={quiz.id} type="warning" name={`"${quiz.title}" est désactivé`}
                       message={`L'administrateur l'a désactivé. ${participants} ne peuvent plus y répondre.`}/>)}
            {list.items.length > 0 &&
                <Table columns={["Titre", "Statut", "Réponses", "Action"]} rows={list.items.map((quiz) => [
                    quiz.title,
                    <Badge name={quiz.is_active ? STATUS_LABELS[quiz.status] : "Désactivé"}/>,
                    quiz.attempts_count,
                    action(quiz),
                ])}/>}
            <AdminListFooter error={list.error} loading={list.loading} hasMore={list.hasMore} empty={list.items.length === 0}
                             emptyText="Vous n'avez pas encore créé de quiz." onRetry={list.retry} onMore={list.loadMore}/>
            <Dialog open={finishing !== null} name={`Terminer "${finishing?.title ?? ""}" ?`}
                    message={`${participants} ne pourront plus y répondre. Vous pourrez ensuite consulter les résultats.`}
                    confirmName="Terminer le quiz" onConfirm={finish} onCancel={() => setFinishing(null)}/>
        </>
    );
};

const MyQuizzes: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const {user} = useOutletContext<ILayoutContext>();

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (user.role !== "school" && user.role !== "enterprise") {
        return <Alert type="info" name="Page réservée" message="Seuls les comptes école et entreprise créent des quiz."/>;
    }

    const isSchool = user.role === "school";

    return (
        <>
            <section className={"flex flex-wrap items-center justify-between gap-6"}>
                <PageTitle name={isSchool ? "Mes quiz" : "Mes questionnaires"}
                           description={isSchool
                               ? "Créez un quiz noté, lancez-le, puis consultez les notes."
                               : "Créez une enquête, partagez son lien, analysez les réponses."}/>
                <RedButton name="Créer un quiz" icon="plus" onClick={() => navigate(ROUTES.CREATE_QUIZ)}/>
            </section>
            <QuizTable key={user.id} isSchool={isSchool}/>
        </>
    );
};

export default MyQuizzes;
