import { Navigate, useLocation, useNavigate, useOutletContext } from "react-router";
import RedButton from "../components/RedButton.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import { ROUTES } from "../utils/constants.ts";
import Table from "../components/Table.tsx";
import { useState } from "react";
import type { IRedirectState } from "../utils/redirect.ts";
import type { ILayoutContext } from "../components/Layout.tsx";

const UserDashboard: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useOutletContext<ILayoutContext>();
    if (user === null) return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname } satisfies IRedirectState} />;

    const [copyLabel, setCopyLabel] = useState("Copier le lien");

    const link = "https://lienduquiz";
    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopyLabel("Lien copié");
        } catch {
            setCopyLabel("Copie impossible, sélectionne le lien");
        }
    };

    return (<>
        <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Mes quiz</h1>
        <section className="flex flex-wrap items-start justify-between gap-4 mb-0">
            <p className="mt-0 mb-0 text-lg font-normal text-[#5F566F]">
                Crée un quiz noté, lance le, puis consulte les notes.
            </p>
            <RedButton name="Créer un quiz" onClick={() => navigate(ROUTES.CREATE_QUIZ)} />
        </section>
        <section className="flex flex-wrap gap-4">
            <Table columns={["Quiz", "Statut", "Réponses", "Action"]} rows={[
                ["Nom du quiz", "include component here", "6", <PurpleButton name="Voir les notes" onClick={() => navigate(ROUTES.SCORE_HISTORY)} />,],
                ["Nom du quiz", "include component here", "12", <PurpleButton name="Copier le lien" onClick={copyLink} />,],
                ["Nom du quiz", "include component here", "0", <PurpleButton name="Continuer" onClick={() => navigate(ROUTES.CREATE_QUIZ)} />,],
                ["Nom du quiz", "include component here", "3", <PurpleButton name="Voir le quiz" onClick={() => navigate(ROUTES.QUIZ)} />,],
            ]} />
        </section>
    </>)
}


export default UserDashboard;