import StatusCard from "../components/StatusCard.tsx";

const QuizUnavailable: () => React.JSX.Element = () =>
    <StatusCard name="Ce quiz n'est plus disponible" button="Voir le catalogue"
                message="Il a été désactivé. Contacte la personne qui t'a envoyé le lien."/>;

export default QuizUnavailable
