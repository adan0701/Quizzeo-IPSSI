import {Navigate, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import Question from "../components/Question.tsx";
import QuizList from "../components/QuizList.tsx";
import RedButton from "../components/RedButton.tsx";
import {ROUTES} from "../utils/constants.ts";

const Home: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const {user} = useOutletContext<ILayoutContext>();

    if (user?.role === "admin") return <Navigate to={ROUTES.ADMIN_USERS} replace/>;

    return (
        <>
            <section className={"lg:py-8 flex items-center gap-20"}>
                <div className={"grow flex flex-col sm:items-start gap-6"}>
                    <h1 className={"font-bold text-[40px]/12 lg:text-[56px]/16"}>Répondez à un quiz, découvrez votre score</h1>
                    <p className={"text-lg font-normal text-[#5F566F]"}>
                        Choisissez un quiz de cinq questions ou créez le vôtre et partagez son lien.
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

            {user && <QuizList key={user.id} user={user}/>}
            {user === null && <Alert type="info" name="Vous n'êtes pas connecté" message="Connectez-vous pour retrouver vos quiz."/>}
        </>
    )
}

export default Home
