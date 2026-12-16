import Icon, {type IconName} from "./Icon.tsx";

interface IProps {
    name: string,
    detail: string,
    icon: IconName,
    group: string,
    checked: boolean,
    onChange: () => void,
}

const RoleCard: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <label className={"w-full p-4 flex flex-col gap-2 rounded-xl border border-[#8C73B4] bg-white text-[#6F559B] cursor-pointer transition-colors duration-150 has-checked:bg-[#F5F3FA] has-checked:border-[#553F7B] has-checked:inset-ring has-checked:inset-ring-[#553F7B] outline-[#B5A6D0] has-focus-visible:outline-4"}>
            <input type="radio" name={props.group} checked={props.checked} onChange={props.onChange}
                   className={"sr-only"}/>
            <Icon name={props.icon}/>
            <span className={"text-base text-[#231A35]"}>{props.name}</span>
            <span className={"text-sm font-normal text-[#5F566F]"}>{props.detail}</span>
        </label>
    )
}

export default RoleCard
