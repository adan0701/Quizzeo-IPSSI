import { useNavigate } from "react-router";
import PurpleButton from "../components/PurpleButton.tsx";
import { ROUTES } from "../utils/constants.ts";
import Table from "../components/Table.tsx";

const ScoreHistory: () => React.JSX.Element = () => {
    const navigate = useNavigate();

    return (<>
        <h1 className="font-bold text-[28px]/10 lg:text-[36px]/12">Historique des scores</h1>
        <section className="flex flex-wrap items-start justify-between gap-4 mb-0">
            <p className="mt-0 mb-0 text-lg font-normal text-[#5F566F]">
                        Tes dernières tentatives, de la plus récente à la plus ancienne.
            </p>
            <PurpleButton name="Retour au catalogue" onClick={() => navigate(ROUTES.HOME)} />
        </section>
            <section className="flex flex-wrap gap-4">
                <Table columns={["Quiz", "", "Score", "Date"]} rows={[
                    ["Nom du quiz", "", "-/5", "JJ mois AAAA, HH:MM"],
                    ["Nom du quiz", "", "-/5", "JJ mois AAAA, HH:MM"],
                    ["Nom du quiz", "", "-/5", "JJ mois AAAA, HH:MM"],
                    ["Nom du quiz", "", "-/5", "JJ mois AAAA, HH:MM"],               
                ]} />
            </section>
    </>)

}

export default ScoreHistory;