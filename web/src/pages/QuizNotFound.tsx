import StatusCard from "../components/StatusCard.tsx";

const QuizNotFound: () => React.JSX.Element = () =>
    <StatusCard name="Ce quiz n'existe pas" button="Retour à l'accueil" icon="arrowLeft"
                message="Le lien est incomplet ou l'identifiant est inconnu. Vérifiez l'adresse ou demandez un nouveau lien à la personne qui vous l'a envoyé."/>;

export default QuizNotFound
