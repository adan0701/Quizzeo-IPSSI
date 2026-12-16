import { useState } from "react";
import { generatePath, useNavigate, useParams } from "react-router";
import RedButton from "../components/RedButton.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import { ROUTES } from "../utils/constants.ts";
import TextButton from "../components/TextButton.tsx";
import TextArea from "../components/TextArea.tsx";

const ShareQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const { token = "" } = useParams();
    const [copyLabel, setCopyLabel] = useState("Copier le lien");
    const path = generatePath(ROUTES.QUIZ, { token });
    const link = window.location.origin + path;

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopyLabel("Lien copié");
        } catch {
            setCopyLabel("Copie impossible, sélectionne le lien");
        }
    };

    return (<>
        <div className="flex justify-center px-4 py-16">
            <section className="w-full max-w-200 rounded-3xl border-2 border-[#F00] bg-white p-8 shadow-[4px_4px_0_#FFA07A]">
                <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Partage ton quiz</h1>
                <p className="mt-3 mb-6 text-lg font-normal text-[#5F566F]">
                    Toute personne qui a ce lien peut y répondre.
                </p>
                    <TextArea label="Lien du quiz" value={link} onChange={() => { }} />
                <div className="flex flex-wrap items-center gap-3 mt-6">
                    <RedButton name={copyLabel} onClick={copyLink} icon={"chevronDown"} />
                    <PurpleButton name="Ouvrir le quiz" onClick={() => navigate(path)} />     
                    <TextButton name="Voir le catalogue" onClick={() => navigate(ROUTES.HOME)} />
                </div>
            </section>
        </div>

    </>)


}

export default ShareQuiz;