import {useState} from "react";
import {generatePath, Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import QuestionForm, {type IQuestion} from "../components/QuestionForm.tsx";
import RedButton from "../components/RedButton.tsx";
import TextArea from "../components/TextArea.tsx";
import TextButton from "../components/TextButton.tsx";
import {addQuestion, ApiError, createQuiz, getOwnedQuizzes, setQuizStatus} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import type {IRedirectState} from "../utils/redirect.ts";

const QUESTION_COUNT = 5;
const CHOICE_COUNT = 3;

interface IQuestionErrors {
    name?: string,
    choices: (string | undefined)[],
    correct?: string,
}

const emptyQuestion = (): IQuestion => ({name: "", choices: Array(CHOICE_COUNT).fill(""), correct: null});

const checkQuestion = (question: IQuestion, scored: boolean): IQuestionErrors => ({
    name: question.name.trim() ? undefined : "Écrivez l'énoncé de la question.",
    choices: question.choices.map((choice) => choice.trim() ? undefined : "Écrivez ce choix."),
    correct: scored && question.correct === null ? "Cochez la bonne réponse." : undefined,
});

const saveQuiz = async (title: string, questions: IQuestion[], scored: boolean): Promise<string> => {
    const {id} = await createQuiz(title.trim());
    for (const question of questions) {
        await addQuestion(id, question.name.trim(), question.choices.map((choice) => choice.trim()), scored ? question.correct : null);
    }
    await setQuizStatus(id, "launched");
    const {quizzes} = await getOwnedQuizzes(1);
    const token = quizzes.find((quiz) => quiz.id === id)?.link_token;
    if (!token) throw new ApiError("Le quiz est enregistré, mais son lien est introuvable. Retrouvez-le sur l'accueil.", 0);
    return token;
};

const hasError = (errors: IQuestionErrors) => !!errors.name || !!errors.correct || errors.choices.some(Boolean);

const describeQuestion = (errors: IQuestionErrors, number: number) =>
    errors.name && !errors.correct && !errors.choices.some(Boolean)
        ? `l'énoncé de la question ${number}`
        : `la question ${number}`;

const joinList = (items: string[]) =>
    items.length > 1 ? `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}` : items[0];

const CreateQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useOutletContext<ILayoutContext>();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [questions, setQuestions] = useState<IQuestion[]>(() => Array.from({length: QUESTION_COUNT}, emptyQuestion));
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    if (user === null) return <Navigate to={ROUTES.LOGIN} replace state={{from: location.pathname} satisfies IRedirectState}/>;

    const scored = user?.role !== "enterprise";

    const errors = {
        title: title.trim() ? undefined : "Écrivez un titre.",
        description: description.trim() ? undefined : "Écrivez une courte description.",
        questions: questions.map((question) => checkQuestion(question, scored)),
    };

    const invalid = [
        ...(errors.title ? ["le titre"] : []),
        ...(errors.description ? ["la description"] : []),
        ...errors.questions.flatMap((question, index) => hasError(question) ? [describeQuestion(question, index + 1)] : []),
    ];

    const setQuestion = (index: number) => (question: IQuestion) =>
        setQuestions(questions.map((current, i) => i === index ? question : current));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setSaveError("");
        if (invalid.length > 0) {
            window.scrollTo({top: 0, behavior: "smooth"});
            return;
        }
        setSaving(true);
        saveQuiz(title, questions, scored)
            .then((token) => navigate(generatePath(ROUTES.SHARE_QUIZ, {token}), {state: {saved: true}}))
            .catch((err: ApiError) => {
                setSaving(false);
                setSaveError(err.message);
                window.scrollTo({top: 0, behavior: "smooth"});
            });
    };

    const canCreate = user?.role === "school" || user?.role === "enterprise";

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            <PageTitle name="Créer un quiz" description="Remplissez le titre, la description et les cinq questions. Tous les champs sont obligatoires."/>

            {user && !canCreate &&
                <Alert type="info" name="Création réservée" message="Seuls les comptes école et entreprise peuvent créer un quiz."/>}

            {submitted && invalid.length > 0 &&
                <Alert type="error" name="Le quiz n'est pas enregistré"
                       message={`Corrigez ${joinList(invalid)}. Vos autres réponses sont conservées.`}/>}

            {saveError && <Alert type="error" name="Le quiz n'est pas enregistré" message={saveError}/>}

            <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-6"}>
                <Input label="Titre" value={title} onChange={setTitle} error={submitted ? errors.title : undefined}/>
                <TextArea label="Description courte" value={description} onChange={setDescription}
                          help="Elle s'affiche dans le catalogue." error={submitted ? errors.description : undefined}/>

                {questions.map((question, index) => {
                    const questionErrors = submitted ? errors.questions[index] : undefined;
                    return <QuestionForm key={index} number={index + 1} question={question} onChange={setQuestion(index)}
                                         error={questionErrors?.name} choiceErrors={questionErrors?.choices}
                                         correctError={questionErrors?.correct} scored={scored}/>
                })}

                <div className={"flex flex-wrap items-center gap-4"}>
                    <RedButton type="submit" name={saving ? "Enregistrement..." : "Enregistrer le quiz"} disabled={!canCreate || saving}/>
                    <TextButton name="Annuler" onClick={() => navigate(ROUTES.HOME)}/>
                </div>
            </form>
        </div>
    )
}

export default CreateQuiz
