import {useState} from "react";
import {generatePath, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import RedButton from "../components/RedButton.tsx";
import TextButton from "../components/TextButton.tsx";
import {type ApiError, createQuiz} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {checkText} from "../utils/questions.ts";

const CreateQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const {user} = useOutletContext<ILayoutContext>();
    const [title, setTitle] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (user.role !== "school" && user.role !== "enterprise") {
        return <Alert type="info" name="Création réservée" message="Seuls les comptes école et entreprise peuvent créer un quiz."/>;
    }

    const error = checkText(title, "Écrivez un titre.");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setSaveError("");
        if (error) return;
        setSaving(true);
        try {
            const {id} = await createQuiz(title.trim());
            navigate(generatePath(ROUTES.QUIZ_EDITOR, {id: String(id)}));
        } catch (err) {
            setSaveError((err as ApiError).message);
            setSaving(false);
        }
    };

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            <PageTitle name="Créer un quiz"
                       description="Donnez-lui un titre. Vous ajouterez ensuite les questions, puis vous le lancerez quand il sera prêt."/>

            {saveError && <Alert type="error" name="Le quiz n'est pas créé" message={saveError}/>}

            <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-6"}>
                <Input label="Titre" value={title} onChange={setTitle} error={submitted ? error : undefined}/>
                <div className={"flex flex-wrap items-center gap-4"}>
                    <RedButton type="submit" name={saving ? "Création..." : "Créer le quiz"} disabled={saving}/>
                    <TextButton name="Annuler" onClick={() => navigate(ROUTES.MY_QUIZZES)}/>
                </div>
            </form>
        </div>
    )
}

export default CreateQuiz
