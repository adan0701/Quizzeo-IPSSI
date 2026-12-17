import Icon, {type IconName} from "./Icon.tsx";

interface IProps {
    name?: string,
    icon?: IconName,
    disabled?: boolean,
    type?: "button" | "submit",
    onClick?: () => void,
}

const RedButton: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <button type={props.type || "button"} onClick={props.onClick} disabled={props.disabled}
                className={"text-white bg-[#D4353A] min-h-13 px-5.5 flex gap-2 rounded-xl items-center justify-center cursor-pointer outline-[#B5A6D0] focus-visible:outline-4 shadow-[4px_4px_0_#FACDCD] transition duration-150 hover:bg-[#AF2429] hover:shadow-none disabled:bg-[#E5E1ED] disabled:text-[#5F566F] disabled:shadow-none disabled:cursor-not-allowed"}>
            {props.icon && <Icon name={props.icon} size={20}/>}
            <span className={"text-lg"}>{props.name || "Button"}</span>
        </button>
    )
}

export default RedButton
