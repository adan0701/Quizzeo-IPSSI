import { useState } from "react";
import Question from "../components/Question";
import RedButton from "../components/RedButton";
import TextButton from "../components/TextButton";




const Quiz: React.FC = () => {
    const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));

    function handleAnswerChange(questionIndex: number, answer: number | null) {
        const newAnswers = [...answers];
        newAnswers[questionIndex] = answer;
        setAnswers(newAnswers);
    }

    return (
        <>
            <div className={"flex flex-col gap-6 w-full max-w-3xl mx-auto px-4 py-6"}>
                <h1>Les bases de PHP</h1>
                <p className={"text-lg font-normal text-[#5F566F]"}>
                    Cinq questions, une seule bonne réponse à chaque fois. Une question laisée vide vaut zero.</p>
                <Question name={"Que signifie PHP ?"} number={1} total={5} choices={["PHP: Hypertext Preprocessor", "Personal Home Program", "Private Hosting Protocol"]} answer={answers[1]} onChange={(answer) => {
                    handleAnswerChange(1, answer)
                }} />

                <Question name={"Quel symbole précède le nom d'une variable ?"} number={2} total={5} choices={["$", "@", "%"]} answer={answers[2]} onChange={(answer) => {
                    handleAnswerChange(2, answer)
                }} />
                <Question name={"Quelle fonction compte les éléments d'un tableau ?"} number={3} total={5} choices={["count()", "size()", "sum()"]} answer={answers[3]} onChange={(answer) => {
                    handleAnswerChange(3, answer)
                }} />
                <Question name={"Quelle variable contient un formulaire envoyé en POST ?"} number={4} total={5} choices={["$_GET", "$_POST", "$_SESSION"]} answer={answers[4]} onChange={(answer) => {
                    handleAnswerChange(4, answer)
                }} />
                <Question name={"Quelle fonction transforme un tableau en JSON ?"} number={5} total={5} choices={["json_encode()", "json_decode()", "json_parse()"]} answer={answers[5]} onChange={(answer) => {
                    handleAnswerChange(5, answer)
                }} />
            </div>
            <div className={"flex flex-grid gap-4 w-full max-w-3xl mx-auto px-4 py-6"}>
                <RedButton name={"Voir mon score"} onClick={() => {
                    console.log("Réponses soumises :", answers);
                }} />
                <TextButton name={"Retour au catalogue"} onClick={() => {
                    setAnswers(Array(10).fill(null));
                }} />
            </div>

        </>

    )
}

export default Quiz;

