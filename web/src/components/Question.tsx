import {useId} from "react";
import Answer from "./Answer.tsx";
import Badge from "./Badge.tsx";

interface IProps {
    name: string,
    number: number,
    total: number,
    choices: string[],
    answer: number | null,
    onChange?: (answer: number) => void,
    correct?: number,
}

const Question: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();
    const corrected = props.correct !== undefined;

    const getState = (index: number) => {
        if (!corrected) return undefined;
        if (index === props.correct) return index === props.answer ? "correct" : "expected";
        return index === props.answer ? "wrong" : undefined;
    }

    const getResult = () => {
        if (props.answer === null) return "Sans réponse";
        return props.answer === props.correct ? "Bonne réponse" : "Mauvaise réponse";
    }

    return (
        <fieldset aria-labelledby={id}
                  className={"w-full min-w-0 p-6 flex flex-col gap-4 bg-white border border-[#E5E1ED] rounded-[20px]"}>
            <div className={"flex items-center justify-between gap-3"}>
                <p className={"text-sm text-[#6F559B]"}>Question {props.number} sur {props.total}</p>
                {corrected && <Badge name={getResult()}/>}
            </div>
            <h3 id={id} className={"text-xl text-[#231A35]"}>{props.name}</h3>
            <div className={"flex flex-col gap-3"}>
                {props.choices.map((choice, index) =>
                    <Answer key={index} name={choice} group={id} checked={index === props.answer} state={getState(index)}
                            onChange={corrected ? undefined : () => props.onChange?.(index)}/>)}
            </div>
        </fieldset>
    )
}

export default Question
