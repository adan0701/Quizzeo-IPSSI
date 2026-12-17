import Icon, {type IconName} from "./Icon.tsx";

interface IProps {
    name?: string,
    icon?: IconName,
    disabled?: boolean,
    type?: "button" | "submit",
    onClick?: () => void,
}

const PurpleButton: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <button type={props.type || "button"} onClick={props.onClick} disabled={props.disabled}
                className={"text-[#6F559B] bg-white border-2 border-[#8C73B4] min-h-13 px-5 flex gap-2 rounded-xl items-center justify-center cursor-pointer outline-[#B5A6D0] focus-visible:outline-4 transition-colors duration-150 hover:bg-[#F5F3FA] disabled:bg-[#E5E1ED] disabled:border-[#E5E1ED] disabled:text-[#5F566F] disabled:cursor-not-allowed"}>
            {props.icon && <Icon name={props.icon} size={20}/>}
            <span className={"text-lg"}>{props.name || "Button"}</span>
        </button>
    )
}

export default PurpleButton
