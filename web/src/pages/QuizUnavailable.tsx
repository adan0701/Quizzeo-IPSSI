import StatusCard from "../components/StatusCard.tsx";

const QuizUnavailable: () => React.JSX.Element = () =>
    <StatusCard name="Ce quiz n'est plus disponible" button="Retour à l'accueil"
                message="Il est terminé ou a été désactivé. Contactez la personne qui vous a envoyé le lien."/>;

export default QuizUnavailable
