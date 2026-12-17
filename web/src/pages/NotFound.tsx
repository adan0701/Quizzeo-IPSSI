import StatusCard from "../components/StatusCard.tsx";

const NotFound: () => React.JSX.Element = () =>
    <StatusCard name="Cette page n'existe pas" button="Retour à l'accueil" icon="arrowLeft"
                message="L'adresse est incorrecte ou la page a été déplacée. Vérifiez le lien ou retournez à l'accueil."/>;

export default NotFound
