import { useNavigate } from "react-router";
import RedButton from "../components/RedButton.tsx";
import { ROUTES } from "../utils/constants.ts";

const QuizNotFound: () => React.JSX.Element = () => {
    const navigate = useNavigate();

    return (
        <main className="flex justify-center px-4 py-16">
            <section className="w-full max-w-200 rounded-3xl border-2 border-[#F5B731] bg-white p-8 shadow-[4px_4px_0_#FDE9B8]">
                <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Ce Quiz n'existe pas</h1>
                <p className="mt-3 mb-6 text-lg font-normal text-[#5F566F]">
                    Le lien est incomplet ou l'identifiant est inconnu. Vérifie l'adresse ou choisis un autre quiz dans le catalogue.
                </p>
                <RedButton name="Retour au catalogue" onClick={() => navigate(ROUTES.HOME)} icon={"chevronDown"} />
            </section>
        </main>
    );
};

export default QuizNotFound;
