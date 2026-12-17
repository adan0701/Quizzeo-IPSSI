import StatusCard from "../components/StatusCard.tsx";

const QuizNotFound: () => React.JSX.Element = () =>
    <StatusCard name="Ce quiz n'existe pas" button="Retour au catalogue" icon="arrowLeft"
                message="Le lien est incomplet ou l'identifiant est inconnu. Vérifiez l'adresse ou choisissez un autre quiz dans le catalogue."/>;

export default QuizNotFound
