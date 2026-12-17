import StatusCard from "../components/StatusCard.tsx";

const NotFound: () => React.JSX.Element = () =>
    <StatusCard name="Cette page n'existe pas" button="Retour au catalogue" icon="arrowLeft"
                message="L'adresse est incorrecte ou la page a été déplacée. Vérifie le lien ou retourne au catalogue."/>;

export default NotFound
