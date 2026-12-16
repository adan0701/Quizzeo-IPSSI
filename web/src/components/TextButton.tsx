import Icon, {type IconName} from "./Icon.tsx";

interface IProps {
    name?: string,
    icon?: IconName,
    disabled?: boolean,
    onClick: () => void,
}

const TextButton: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <button type="button" onClick={props.onClick} disabled={props.disabled}
                className={"text-[#6F559B] min-h-12 px-5 flex gap-2 rounded-xl items-center justify-center cursor-pointer outline-[#B5A6D0] focus-visible:outline-4 transition-colors duration-150 hover:bg-[#F5F3FA] disabled:bg-transparent disabled:text-[#5F566F] disabled:cursor-not-allowed"}>
            {props.icon && <Icon name={props.icon} size={20}/>}
            <span className={"text-lg"}>{props.name || "Button"}</span>
        </button>
    )
}

export default TextButton
