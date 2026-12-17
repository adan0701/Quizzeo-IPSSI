import StatusCard from "../components/StatusCard.tsx";

const QuizUnavailable: () => React.JSX.Element = () =>
    <StatusCard name="Ce quiz n'est plus disponible" button="Voir le catalogue"
                message="Il a été désactivé. Contactez la personne qui vous a envoyé le lien."/>;

export default QuizUnavailable
