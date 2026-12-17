import {useEffect, useState} from "react";
import {generatePath, useNavigate, useOutletContext, useParams} from "react-router";
import Alert from "../components/Alert.tsx";
import Badge from "../components/Badge.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import QuestionForm from "../components/QuestionForm.tsx";
import RedButton from "../components/RedButton.tsx";
import TextButton from "../components/TextButton.tsx";
import {addQuestion, type ApiError, getEditorQuiz, type IEditorQuestion, type IEditorQuiz, setQuizStatus} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {STATUS_LABELS} from "../utils/labels.ts";
import {
    checkQuestion,
    emptyQuestion,
    hasQuestionError,
    type IQuestion,
    isQuestionEmpty,
    toNewQuestion,
    TYPE_LABELS
} from "../utils/questions.ts";
import QuizNotFound from "./QuizNotFound.tsx";

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;

const SavedQuestion: (props: { question: IEditorQuestion, number: number, scored: boolean }) => React.JSX.Element =
    (props: { question: IEditorQuestion, number: number, scored: boolean }) => {
        const question = props.question;

        return (
            <section className={"w-full p-6 flex flex-col gap-4 bg-white border border-[#E5E1ED] rounded-[20px]"}>
                <div className={"flex flex-wrap items-center justify-between gap-3"}>
                    <p className={"text-sm text-[#6F559B]"}>Question {props.number}</p>
                    <p className={"text-sm font-normal text-[#5F566F]"}>
                        {props.scored ? plural(question.points ?? 0, "point") : TYPE_LABELS[question.type]}
                    </p>
                </div>
                <h3 className={"text-xl text-[#231A35]"}>{question.label}</h3>
                {question.type === "qcm"
                    ? <ul className={"flex flex-col gap-2"}>
                        {question.choices.map((choice) =>
                            <li key={choice.id}
                                className={"min-h-12 px-4 py-3 flex flex-wrap items-center justify-between gap-3 border border-[#E5E1ED] rounded-xl text-base font-normal"}>
                                {choice.label}
                                {props.scored && choice.is_correct && <Badge name="Bonne réponse"/>}
                            </li>)}
                    </ul>
                    : <p className={"text-sm font-normal text-[#5F566F]"}>Le participant écrit sa réponse dans une zone de texte.</p>}
            </section>
        );
    };

const Editor: (props: { quizId: number, isSchool: boolean }) => React.JSX.Element = (props: { quizId: number, isSchool: boolean }) => {
    const navigate = useNavigate();
    const scored = props.isSchool;
    const [quiz, setQuiz] = useState<IEditorQuiz>();
    const [loadError, setLoadError] = useState<ApiError>();
    const [question, setQuestion] = useState<IQuestion>(emptyQuestion);
    const [submitted, setSubmitted] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<{ name: string, message: string }>();

    useEffect(() => {
        getEditorQuiz(props.quizId).then(setQuiz).catch(setLoadError);
    }, [props.quizId]);

    if (loadError?.status === 404 || loadError?.status === 403) return <QuizNotFound/>;
    if (loadError) return <Alert type="error" name="Impossible d'ouvrir ce quiz" message={loadError.message}/>;
    if (!quiz) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;

    const draft = quiz.status === "draft";
    const errors = checkQuestion(question, scored);
    const total = quiz.questions.reduce((sum, saved) => sum + (saved.points ?? 0), 0);
    const backToList = () => navigate(ROUTES.MY_QUIZZES);

    const fail = (name: string, e: unknown) => {
        setError({name, message: (e as ApiError).message});
        window.scrollTo({top: 0, behavior: "smooth"});
    };

    const addCurrent = async () => {
        setSubmitted(true);
        if (hasQuestionError(errors)) return false;
        try {
            await addQuestion(props.quizId, toNewQuestion(question, scored));
        } catch (e) {
            fail("La question n'est pas ajoutée", e);
            return false;
        }
        setQuestion(emptyQuestion());
        setSubmitted(false);
        await getEditorQuiz(props.quizId).then(setQuiz, (e) => fail("Impossible de recharger le quiz", e));
        return true;
    };

    const run = async (task: () => Promise<void>) => {
        setBusy(true);
        setError(undefined);
        await task();
        setBusy(false);
    };

    const add = () => run(async () => {
        await addCurrent();
    });

    const saveDraft = () => run(async () => {
        if (!isQuestionEmpty(question) && !await addCurrent()) return;
        backToList();
    });

    const launch = () => run(async () => {
        if (!isQuestionEmpty(question) && !await addCurrent()) return;
        try {
            await setQuizStatus(props.quizId, "launched");
        } catch (e) {
            fail(scored ? "Le quiz n'est pas lancé" : "Le questionnaire n'est pas lancé", e);
            return;
        }
        navigate(generatePath(ROUTES.SHARE_QUIZ, {token: quiz.link_token}), {state: {saved: true}});
    });

    const name = scored ? "le quiz" : "le questionnaire";
    const description = () => {
        if (draft) {
            return scored
                ? `${plural(quiz.questions.length, "question")}, ${plural(total, "point")} au total. La correction est automatique.`
                : "Choisissez le type de chaque question : choix multiple ou réponse libre.";
        }
        if (quiz.status === "launched") return "Il est lancé : ses questions ne peuvent plus être modifiées.";
        return "Il est terminé : plus personne ne peut y répondre.";
    };

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            <div className={"flex flex-wrap gap-2"}>
                <Badge name={STATUS_LABELS[quiz.status]}/>
                {!quiz.is_active && <Badge name="Désactivé"/>}
            </div>
            <PageTitle name={draft ? `Modifier ${name}` : quiz.title} description={description()}/>

            {!quiz.is_active &&
                <Alert type="warning" name="Désactivé par l'administrateur"
                       message={`${scored ? "Les élèves" : "Les participants"} ne peuvent plus y répondre.`}/>}
            {error && <Alert type="error" name={error.name} message={error.message}/>}

            {draft && <Input label="Titre" value={quiz.title} disabled/>}

            {quiz.questions.map((saved, index) =>
                <SavedQuestion key={saved.id} question={saved} number={index + 1} scored={scored}/>)}

            {!draft && quiz.questions.length === 0 &&
                <p className={"text-base font-normal text-[#5F566F]"}>Ce quiz ne contient aucune question.</p>}

            {draft &&
                <>
                    <QuestionForm number={quiz.questions.length + 1} question={question} onChange={setQuestion}
                                  scored={scored} errors={submitted ? errors : undefined}/>
                    <div className={"flex"}>
                        <PurpleButton name="Ajouter une question" icon="plus" disabled={busy} onClick={add}/>
                    </div>
                    <div className={"flex flex-wrap items-center gap-4"}>
                        <RedButton name={scored ? "Lancer le quiz" : "Lancer le questionnaire"} disabled={busy} onClick={launch}/>
                        <TextButton name="Enregistrer le brouillon" disabled={busy} onClick={saveDraft}/>
                    </div>
                </>}

            {!draft &&
                <div className={"flex flex-wrap items-center gap-4"}>
                    {quiz.status === "launched" && quiz.is_active &&
                        <RedButton name={`Partager ${name}`} icon="copy"
                                   onClick={() => navigate(generatePath(ROUTES.SHARE_QUIZ, {token: quiz.link_token}))}/>}
                    {quiz.status === "finished" &&
                        <RedButton name={scored ? "Voir les notes" : "Voir les réponses"}
                                   onClick={() => navigate(generatePath(ROUTES.QUIZ_RESULTS, {id: String(props.quizId)}))}/>}
                    <TextButton name="Retour à mes quiz" onClick={backToList}/>
                </div>}
        </div>
    );
};

const QuizEditor: () => React.JSX.Element = () => {
    const {id = ""} = useParams();
    const {user} = useOutletContext<ILayoutContext>();
    const quizId = Number(id);

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (user.role !== "school" && user.role !== "enterprise") {
        return <Alert type="info" name="Page réservée" message="Seuls les comptes école et entreprise créent des quiz."/>;
    }
    if (!/^\d+$/.test(id) || quizId <= 0) return <QuizNotFound/>;

    return <Editor key={quizId} quizId={quizId} isSchool={user.role === "school"}/>;
};

export default QuizEditor;
