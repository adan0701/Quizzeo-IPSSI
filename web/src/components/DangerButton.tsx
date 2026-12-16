import Icon, {type IconName} from "./Icon.tsx";

interface IProps {
    name?: string,
    icon?: IconName,
    disabled?: boolean,
    onClick: () => void,
}

const DangerButton: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <button type="button" onClick={props.onClick} disabled={props.disabled}
                className={"text-[#AF2429] bg-white border-2 border-[#D4353A] min-h-13 px-5 flex gap-2 rounded-xl items-center justify-center cursor-pointer outline-[#B5A6D0] focus-visible:outline-4 transition-colors duration-150 hover:bg-[#FEF1F1] disabled:bg-[#E5E1ED] disabled:border-[#E5E1ED] disabled:text-[#5F566F] disabled:cursor-not-allowed"}>
            {props.icon && <Icon name={props.icon} size={20}/>}
            <span className={"text-lg"}>{props.name || "Button"}</span>
        </button>
    )
}

export default DangerButton
