import {useId} from "react";
import Icon from "./Icon.tsx";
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
    choiceErrors?: (string | undefined)[],
    correctError?: string,
    scored?: boolean,
}

const QuestionForm: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();
    const question = props.question;
    const scored = props.scored ?? true;
    const invalid = !!props.error || !!props.correctError || !!props.choiceErrors?.some(Boolean);

    return (
        <fieldset aria-labelledby={id}
                  className={`w-full min-w-0 p-6 flex flex-col gap-5 bg-white border rounded-[20px] ${invalid ? "border-[#D4353A] inset-ring inset-ring-[#D4353A]" : "border-[#E5E1ED]"}`}>
            <h3 id={id} className={"text-xl text-[#231A35]"}>Question {props.number}</h3>
            <Input label="Énoncé" value={question.name} error={props.error}
                   onChange={(name) => props.onChange({...question, name})}/>
            <div className={"flex flex-col gap-3"}>
                <p className={"text-sm font-normal text-[#5F566F]"}>{scored ? "Remplissez les trois choix et cochez la bonne réponse." : "Remplissez les trois choix."}</p>
                {props.correctError &&
                    <p className={"flex items-center gap-1 text-sm font-normal text-[#AF2429]"}>
                        <Icon name="alert" size={16}/>
                        {props.correctError}
                    </p>}
                {question.choices.map((choice, index) =>
                    <div key={index} className={"flex items-start gap-2"}>
                        {scored &&
                            <div className={"pt-7"}>
                                <Radio label={`Le choix ${index + 1} est la bonne réponse`} group={id}
                                       checked={index === question.correct}
                                       onChange={() => props.onChange({...question, correct: index})}/>
                            </div>}
                        <Input label={`Choix ${index + 1}`} value={choice} error={props.choiceErrors?.[index]}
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
