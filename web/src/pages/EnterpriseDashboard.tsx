import { Navigate, useLocation, useNavigate, useOutletContext } from "react-router";
import RedButton from "../components/RedButton.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import { ROUTES } from "../utils/constants.ts";
import Table from "../components/Table.tsx";
import type { IRedirectState } from "../utils/redirect.ts";
import type { ILayoutContext } from "../components/Layout.tsx";

const EnterpriseDashboard: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useOutletContext<ILayoutContext>();
    if (user === null) return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname } satisfies IRedirectState} />;

    const link = "https://lienduquiz";
    const copyLink = async () => {
        await navigator.clipboard.writeText(link);
    };

    return (<>
        <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Mes questionnaires</h1>
        <section className="flex flex-wrap items-start justify-between gap-4 mb-0">
            <p className="mt-0 mb-0 text-lg font-normal text-[#5F566F]">
                Créez une enquête, partagez son lien, analysez les réponses.
            </p>
            <RedButton name="Créer un quiz" onClick={() => navigate(ROUTES.CREATE_QUIZ)} />
        </section>
        <section className="flex flex-wrap gap-4">
            <Table columns={["Titre", "Statut", "Réponses", "Action"]} rows={[
                ["Nom du questionnaire", "include component here", "40", <PurpleButton name="Voir les réponses" onClick={() => navigate(ROUTES.SCORE_HISTORY)} />,],
                ["Nom du questionnaire", "include component here", "9", <PurpleButton name="Voir le quiz" onClick={() => navigate(ROUTES.QUIZ)} />,],
                ["Nom du questionnaire", "include component here", "0", <PurpleButton name="Continuer" onClick={() => navigate(ROUTES.CREATE_QUIZ)} />,],
            ]} />
        </section>
    </>)
}


export default EnterpriseDashboard;