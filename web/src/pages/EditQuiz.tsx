import React from "react";
import RedButton from "../components/RedButton";
import TextButton from "../components/TextButton";
import QuestionForm from "../components/QuestionForm";
import TextArea from "../components/TextArea";



const EditQuiz: React.FC = () => {
    return (
        <>
            <div className={"flex flex-col gap-6 w-full max-w-3xl mx-auto px-4 py-6"}>
            <h1 className="text-4xl font-bold">Créer un quiz</h1>
                <p className={"text-lg font-medium text-[#5F566F]"}>
                    Remplis le titre, la description et les cinq questions. Tous les champs sont obligatoires.</p>
                <div className="[&_textarea]:!h-16 [&_textarea]:!min-h-0 [&_textarea]:resize-none">
    <TextArea label={"Titre"} value={"Les bases de PHP"} onChange={(value) => {
        console.log("title updated:", value);
    }}/>
</div>
                <TextArea label={"Description courte"} value={"Variables, tableaux et boucles : vérifie que tu maitrises l'essentiel."} onChange={(value) => {
                    console.log("description updated:", value);
                }}/>
                <QuestionForm
                    number={1}
                    question={{
                        name: "Que signifie PHP ?",
                        choices: ["PHP: Hypertext Preprocessor", "Personal Home Program", "Private Hosting Protocol"],
                        correct: 0
                    }}
                    onChange={(question) => {
                        console.log("question updated:", question);
                    }}
                    
                />
                <QuestionForm
                    number={2}
                    question={{
                        name: "Quel symbole précède le nom d'une variable ?",
                        choices: ["#", "$", "@"],
                        correct: 1
                    }}
                    onChange={(question) => {
                        console.log("question updated:", question);
                    }}
                    
                />
                <QuestionForm
                    number={3}
                    question={{
                        name: "Quelle fonction compte les éléments d'un tableau ?",
                        choices: ["count()", "size()", "sum()"],
                        correct: 0
                    }}
                    onChange={(question) => {
                        console.log("question updated:", question);
                    }}
                    
                />
                <QuestionForm
                    number={4}
                    question={{
                        name: "Quelle variable contient un formulaire envoyé en POST ?",
                        choices: ["$_GET", "$_SESSION", "$_POST"],
                        correct: 2
                    }}
                    onChange={(question) => {
                        console.log("question updated:", question);
                    }}
                    
                />
                <QuestionForm
                    number={5}
                    question={{
                        name: "Quelle fonction transforme un tableau en JSON ?",
                        choices: ["json_decode()", "json_encode()", "to_json()"],
                        correct: 0
                    }}
                    onChange={(question) => {
                        console.log("question updated:", question);
                    }}
                    
                />
            </div>
            <div className={"flex flex-grid gap-4 w-full max-w-3xl mx-auto px-4 py-6"}>
                <RedButton name={"Enregistrer le quiz"} onClick={() => {
                    console.log("egrhbhjkjhgfezertyui");
                }} />
                <TextButton name={"Annuler"} onClick={() => {
                  
                }} />
            </div>

        </>

    )
}

export default EditQuiz;
