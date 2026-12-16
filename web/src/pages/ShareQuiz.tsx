import { useNavigate } from "react-router";
import RedButton from "../components/RedButton.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import { ROUTES } from "../utils/constants.ts";
import TextButton from "../components/TextButton.tsx";
import TextArea from "../components/TextArea.tsx";

const ShareQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();

    return (<>
        <main className="flex justify-center px-4 py-16">
            <section className="w-full max-w-200 rounded-3xl border-2 border-[#F00] bg-white p-8 shadow-[4px_4px_0_#FFA07A]">
                <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Partage ton quiz</h1>
                <p className="mt-3 mb-6 text-lg font-normal text-[#5F566F]">
                    Toute personne qui a ce lien peut y répondre sans compte.
                </p>
                <div className="">
                    <TextArea label="Lien du quiz" value="https://lienduquiz" onChange={() => { }} />
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                    <RedButton name="Copier le lien" onClick={() => { }} icon={"chevronDown"} />
                    <PurpleButton name="Ouvrir le quiz" onClick={() => navigate(ROUTES.HOME)} />
                    <TextButton name="Voir le catalogue" onClick={() => navigate(ROUTES.HOME)} />
                </div>
            </section>
        </main>

    </>)


}


export default ShareQuiz;