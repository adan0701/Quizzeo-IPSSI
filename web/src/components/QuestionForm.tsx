import {useId} from "react";
import Input from "./Input.tsx";
import Radio from "./Radio.tsx";

export interface IQuestion {
    name: string,
    choices: string[],
    correct: number | null,
}

interface IProps {
    number: number,
    question: IQuestion,
    onChange: (question: IQuestion) => void,
    error?: string,
}

const QuestionForm: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();
    const question = props.question;

    return (
        <fieldset aria-labelledby={id}
                  className={`w-full min-w-0 p-6 flex flex-col gap-5 bg-white border rounded-[20px] ${props.error ? "border-[#D4353A] inset-ring inset-ring-[#D4353A]" : "border-[#E5E1ED]"}`}>
            <h3 id={id} className={"text-xl text-[#231A35]"}>Question {props.number}</h3>
            <Input label="Énoncé" value={question.name} error={props.error}
                   onChange={(name) => props.onChange({...question, name})}/>
            <div className={"flex flex-col gap-3"}>
                <p className={"text-sm font-normal text-[#5F566F]"}>Remplis les trois choix et coche la bonne réponse.</p>
                {question.choices.map((choice, index) =>
                    <div key={index} className={"flex items-end gap-2"}>
                        <Radio label={`Le choix ${index + 1} est la bonne réponse`} group={id}
                               checked={index === question.correct}
                               onChange={() => props.onChange({...question, correct: index})}/>
                        <Input label={`Choix ${index + 1}`} value={choice}
                               onChange={(value) => props.onChange({
                                   ...question,
                                   choices: question.choices.map((c, i) => i === index ? value : c),
                               })}/>
                    </div>)}
            </div>
        </fieldset>
    )
}

export default QuestionForm
