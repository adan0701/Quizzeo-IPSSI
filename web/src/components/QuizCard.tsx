import Icon from "./Icon.tsx";
import PurpleButton from "./PurpleButton.tsx";

const COLORS = {
    red: "border-[#F05A5B] shadow-[6px_6px_0_#FACDCD] hover:shadow-[10px_10px_0_#FACDCD]",
    purple: "border-[#8C73B4] shadow-[6px_6px_0_#DBD5E8] hover:shadow-[10px_10px_0_#DBD5E8]",
    orange: "border-[#FAA71B] shadow-[6px_6px_0_#FDE4BA] hover:shadow-[10px_10px_0_#FDE4BA]",
} as const;

interface IProps {
    name: string,
    description: string,
    questions: number,
    color: keyof typeof COLORS,
    onClick: () => void,
}

const QuizCard: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <article className={`p-6 flex flex-col items-start gap-4 bg-white border-2 rounded-[20px] transition-shadow duration-150 ${COLORS[props.color]}`}>
            <div className={"flex flex-col gap-2 grow"}>
                <h3 className={"text-xl text-[#231A35]"}>{props.name}</h3>
                <p className={"text-base font-normal text-[#5F566F]"}>{props.description}</p>
            </div>
            <div className={"flex items-center gap-2 text-sm text-[#5F566F]"}>
                <Icon name="help" size={20}/>
                {props.questions} questions
            </div>
            <PurpleButton name="Commencer le quiz" onClick={props.onClick}/>
        </article>
    )
}

export default QuizCard
