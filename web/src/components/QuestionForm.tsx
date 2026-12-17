import {useId} from "react";
import Icon from "./Icon.tsx";
import Input from "./Input.tsx";
import Radio from "./Radio.tsx";
import Select from "./Select.tsx";
import {hasQuestionError, type IQuestion, type IQuestionErrors, TYPE_LABELS} from "../utils/questions.ts";

interface IProps {
    number: number,
    question: IQuestion,
    onChange: (question: IQuestion) => void,
    scored: boolean,
    errors?: IQuestionErrors,
}

const QuestionForm: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();
    const question = props.question;
    const errors = props.errors;
    const withChoices = question.type === "qcm";
    const invalid = !!errors && hasQuestionError(errors);

    return (
        <fieldset aria-labelledby={id}
                  className={`w-full min-w-0 p-6 flex flex-col gap-5 bg-white border rounded-[20px] ${invalid ? "border-[#D4353A] inset-ring inset-ring-[#D4353A]" : "border-[#E5E1ED]"}`}>
            <div className={"flex items-start justify-between gap-4"}>
                <h3 id={id} className={"pt-3 text-xl text-[#231A35]"}>Question {props.number}</h3>
                {props.scored &&
                    <div className={"w-32 shrink-0"}>
                        <Input label="Points" value={question.points} error={errors?.points}
                               onChange={(points) => props.onChange({...question, points})}/>
                    </div>}
            </div>
            <Input label="Énoncé" value={question.name} error={errors?.name}
                   onChange={(name) => props.onChange({...question, name})}/>
            {!props.scored &&
                <Select label="Type de question" value={TYPE_LABELS[question.type]} options={Object.values(TYPE_LABELS)}
                        onChange={(label) => props.onChange({...question, type: label === TYPE_LABELS.free ? "free" : "qcm"})}/>}
            {withChoices
                ? <div className={"flex flex-col gap-3"}>
                    <p className={"text-sm font-normal text-[#5F566F]"}>
                        {props.scored ? "Remplissez les trois choix et cochez la bonne réponse." : "Remplissez les trois choix."}
                    </p>
                    {errors?.correct &&
                        <p className={"flex items-center gap-1 text-sm font-normal text-[#AF2429]"}>
                            <Icon name="alert" size={16}/>
                            {errors.correct}
                        </p>}
                    {question.choices.map((choice, index) =>
                        <div key={index} className={"flex items-start gap-2"}>
                            {props.scored &&
                                <div className={"pt-7"}>
                                    <Radio label={`Le choix ${index + 1} est la bonne réponse`} group={id}
                                           checked={index === question.correct}
                                           onChange={() => props.onChange({...question, correct: index})}/>
                                </div>}
                            <Input label={`Choix ${index + 1}`} value={choice} error={errors?.choices[index]}
                                   onChange={(value) => props.onChange({
                                       ...question,
                                       choices: question.choices.map((c, i) => i === index ? value : c),
                                   })}/>
                        </div>)}
                </div>
                : <p className={"text-sm font-normal text-[#5F566F]"}>Le participant écrit sa réponse dans une zone de texte.</p>}
        </fieldset>
    )
}

export default QuestionForm
