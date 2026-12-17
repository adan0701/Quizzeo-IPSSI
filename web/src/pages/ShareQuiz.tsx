import {useState} from "react";
import {generatePath, useLocation, useNavigate, useParams} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import RedButton from "../components/RedButton.tsx";
import TextButton from "../components/TextButton.tsx";
import {ROUTES} from "../utils/constants.ts";

const ShareQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {token = ""} = useParams();
    const [copyLabel, setCopyLabel] = useState("Copier le lien");
    const link = window.location.origin + generatePath(ROUTES.QUIZ, {token});
    const saved = (location.state as { saved?: boolean } | null)?.saved === true;

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopyLabel("Lien copié");
        } catch {
            setCopyLabel("Copie impossible, sélectionnez le lien");
        }
    };

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            {saved && <Alert type="success" name="Votre quiz est lancé" message="Il apparaît aussi dans Mes quiz."/>}

            <section className={"w-full p-6 lg:p-10 flex flex-col gap-6 bg-white border-2 border-[#F05A5B] rounded-[20px] shadow-[6px_6px_0_#FACDCD]"}>
                <div className={"flex flex-col gap-2"}>
                    <h1 className={"font-bold text-[28px]/10 lg:text-[40px]/12"}>Partagez votre quiz</h1>
                    <p className={"text-lg font-normal text-[#5F566F]"}>Toute personne connectée avec un compte utilisateur peut y répondre grâce à ce lien.</p>
                </div>
                <Input label="Lien du quiz" value={link} readOnly/>
                <div className={"flex flex-wrap items-center gap-4"}>
                    <RedButton name={copyLabel} icon="copy" onClick={copyLink}/>
                    <TextButton name="Voir mes quiz" onClick={() => navigate(ROUTES.MY_QUIZZES)}/>
                </div>
            </section>
        </div>
    )
}

export default ShareQuiz
