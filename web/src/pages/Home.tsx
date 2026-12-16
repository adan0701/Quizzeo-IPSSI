import {generatePath, useNavigate} from "react-router";
import Question from "../components/Question.tsx";
import QuizCard from "../components/QuizCard.tsx";
import RedButton from "../components/RedButton.tsx";
import {ROUTES} from "../utils/constants.ts";

const CARD_COLORS = ["red", "purple", "orange"] as const;

const QUIZZES = [
    {id: "1", name: "temp1", questions: 5, description: "temp1"},
    {id: "2", name: "temp2", questions: 5, description: "temp2"},
    {id: "3", name: "temp3", questions: 5, description: "temp3"},
    {id: "4", name: "temp4", questions: 5, description: "temp4"},
    {id: "5", name: "temp5", questions: 5, description: "temp5"},
    {id: "6", name: "temp6", questions: 5, description: "temp6"},
];

const Home: () => React.JSX.Element = () => {
    const navigate = useNavigate();

    return (
        <>
            <section className={"lg:py-8 flex items-center gap-20"}>
                <div className={"grow flex flex-col sm:items-start gap-6"}>
                    <h1 className={"font-bold text-[40px]/12 lg:text-[56px]/16"}>Réponds à un quiz, découvre ton score</h1>
                    <p className={"text-lg font-normal text-[#5F566F]"}>
                        Choisis un quiz de cinq questions ou crée le tien et partage son lien.
                    </p>
                    <RedButton name="Créer un quiz" icon="plus" onClick={() => navigate(ROUTES.CREATE_QUIZ)}/>
                </div>

                <div inert className={"hidden xl:block relative w-130 shrink-0"}>
                    <div className={"absolute -top-14 -right-[63px] w-72 h-36 bg-[radial-gradient(circle,#F05A5B_2px,transparent_2.5px),radial-gradient(circle,#F05A5B_2px,transparent_2.5px)] bg-size-[24px_36px] bg-position-[-6px_-9px,6px_9px]"}/>
                    <div className={"relative rounded-[20px] shadow-[6px_6px_0_#FACDCD]"}>
                        <Question name="Que signifie PHP ?" number={1} total={5} answer={0}
                                  choices={["PHP: Hypertext Preprocessor", "Personal Home Program", "Private Hosting Protocol"]}/>
                    </div>
                </div>
            </section>

            <section className={"flex flex-col gap-6"}>
                <h2 className={"font-bold text-[28px]/9"}>Quiz disponibles</h2>
                <div className={"grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8"}>
                    {QUIZZES.map((quiz, index) =>
                        <QuizCard key={quiz.id} name={quiz.name} description={quiz.description} questions={quiz.questions}
                                  color={CARD_COLORS[index % CARD_COLORS.length]}
                                  onClick={() => navigate(generatePath(ROUTES.QUIZ, {idtodo: quiz.id}))}/>)}
                </div>
            </section>
        </>
    )
}

export default Home
