import {useEffect, useState} from "react";
import {generatePath, useNavigate} from "react-router";
import {type ApiError, getAnsweredQuizzes, getOwnedQuizzes, type IUser, PAGE_SIZE, type QuizStatus} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import Alert from "./Alert.tsx";
import PurpleButton from "./PurpleButton.tsx";
import QuizCard from "./QuizCard.tsx";

const CARD_COLORS = ["red", "purple", "orange"] as const;

interface IItem {
    id: number,
    name: string,
    status: QuizStatus,
    detail: string,
    shareToken?: string,
}

interface IProps {
    user: IUser,
}

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;

const loadPage = async (isPlayer: boolean, page: number): Promise<IItem[]> => {
    if (isPlayer) {
        const {quizzes} = await getAnsweredQuizzes(page);
        return quizzes.map((quiz) => ({
            id: quiz.id,
            name: quiz.title,
            status: quiz.status,
            detail: quiz.score === null ? "Réponses envoyées" : `Score : ${plural(quiz.score, "point")}`,
        }));
    }

    const {quizzes} = await getOwnedQuizzes(page);
    return quizzes.map((quiz) => ({
        id: quiz.id,
        name: quiz.title,
        status: quiz.status,
        detail: quiz.is_active ? plural(quiz.attempts_count, "participation") : "Désactivé par l'administrateur",
        shareToken: quiz.status === "launched" && quiz.is_active ? quiz.link_token : undefined,
    }));
};

const QuizList: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const navigate = useNavigate();
    const isPlayer = props.user.role === "user";
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState<Record<number, IItem[]>>({});
    const [error, setError] = useState("");
    // incrémenté par "Réessayer" pour relancer le chargement de la page en échec
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        loadPage(isPlayer, page)
            .then((items) => setPages((current) => ({...current, [page]: items})))
            .catch((e: ApiError) => setError(e.message));
    }, [isPlayer, page, retry]);

    const items = Object.values(pages).flat();
    const loading = !pages[page] && !error;

    return (
        <section className={"flex flex-col gap-6"}>
            <h2 className={"font-bold text-[28px]/9"}>{isPlayer ? "Quiz auxquels tu as répondu" : "Tes quiz"}</h2>
            {!loading && !error && items.length === 0 &&
                <p className={"text-base font-normal text-[#5F566F]"}>
                    {isPlayer ? "Ouvre le lien d'un quiz pour y répondre." : "Tu n'as pas encore créé de quiz."}
                </p>}
            <div className={"grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8"}>
                {items.map((quiz, index) => {
                    const token = quiz.shareToken;
                    return <QuizCard key={quiz.id} name={quiz.name} status={quiz.status} detail={quiz.detail}
                                     color={CARD_COLORS[index % CARD_COLORS.length]}
                                     onShare={token ? () => navigate(generatePath(ROUTES.SHARE_QUIZ, {token})) : undefined}/>
                })}
            </div>
            {error && <Alert type="error" name="Impossible de charger les quiz" message={error}/>}
            {error &&
                <div className={"flex justify-center"}>
                    <PurpleButton name="Réessayer" onClick={() => {
                        setError("");
                        setRetry(retry + 1);
                    }}/>
                </div>}
            {loading && <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>}
            {pages[page]?.length === PAGE_SIZE &&
                <div className={"flex justify-center"}>
                    <PurpleButton name="Voir plus" onClick={() => setPage(page + 1)}/>
                </div>}
        </section>
    )
}

export default QuizList
