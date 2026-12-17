const STATES = {
    correct: {
        mention: "Votre réponse",
        box: "bg-[#EDF9F2] border-[#2FA866] inset-ring inset-ring-[#2FA866]",
        radio: "border-[#17693C] checked:bg-[#17693C]",
        text: "text-[#17693C]",
    },
    wrong: {
        mention: "Votre réponse",
        box: "bg-[#FEF1F1] border-[#F05A5B] inset-ring inset-ring-[#F05A5B]",
        radio: "border-[#AF2429] checked:bg-[#AF2429]",
        text: "text-[#AF2429]",
    },
    expected: {
        mention: "Bonne réponse",
        box: "bg-[#EDF9F2] border-[#2FA866] inset-ring inset-ring-[#2FA866]",
        radio: "border-[#17693C]",
        text: "text-[#17693C]",
    },
} as const;

interface IProps {
    name: string,
    group: string,
    checked: boolean,
    onChange?: () => void,
    state?: keyof typeof STATES,
}

const Answer: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const state = props.state && STATES[props.state];
    const box = state?.box || "bg-white border-[#E5E1ED] has-checked:bg-[#F5F3FA] has-checked:border-[#8C73B4] has-checked:inset-ring has-checked:inset-ring-[#8C73B4]";
    const hover = props.onChange ? "cursor-pointer hover:bg-[#F5F3FA] hover:border-[#8C73B4]" : "";

    return (
        <label className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors duration-150 outline-[#B5A6D0] has-focus-visible:outline-4 ${box} ${hover}`}>
            <input type="radio" name={props.group} checked={props.checked} disabled={!props.onChange}
                   onChange={props.onChange}
                   className={`appearance-none size-5 shrink-0 rounded-full border-2 bg-white outline-none checked:shadow-[inset_0_0_0_3px_white] ${state?.radio || "border-[#8C73B4] checked:bg-[#6F559B]"}`}/>
            <span className={"grow text-base font-normal text-[#231A35]"}>{props.name}</span>
            {state && <span className={`text-sm shrink-0 ${state.text}`}>{state.mention}</span>}
        </label>
    )
}

export default Answer
