interface IProps {
    label: string,
    checked: boolean,
    onChange: (checked: boolean) => void,
}

const Switch: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <button type="button" role="switch" aria-checked={props.checked} aria-label={props.label}
                onClick={() => props.onChange(!props.checked)}
                className={`w-12 h-7 p-1 rounded-full cursor-pointer transition-colors duration-150 outline-[#B5A6D0] focus-visible:outline-4 ${props.checked ? "bg-[#6F559B]" : "bg-[#5F566F]"}`}>
            <div className={`size-5 rounded-full bg-white transition-transform duration-150 ${props.checked ? "translate-x-5" : ""}`}/>
        </button>
    )
}

export default Switch
