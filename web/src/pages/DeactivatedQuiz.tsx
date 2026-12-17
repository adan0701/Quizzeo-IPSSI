import { useNavigate } from "react-router";
import RedButton from "../components/RedButton.tsx";
import { ROUTES } from "../utils/constants.ts";

const DeactivatedQuiz: () => React.JSX.Element = () => {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center px-4 py-16">
            <section className="w-full max-w-200 rounded-3xl border-2 border-[#F5B731] bg-white p-8 shadow-[4px_4px_0_#FDE9B8]">
                <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Ce Quiz n'est plus disponible</h1>
                <p className="mt-3 mb-6 text-lg font-normal text-[#5F566F]">
                    Il a été désactivé. Contactez la personne qui vous a envoyé le lien.
                </p>
                <RedButton name="Voir le catalogue" onClick={() => navigate(ROUTES.HOME)} />
            </section>
        </div>
    );
};

export default DeactivatedQuiz;