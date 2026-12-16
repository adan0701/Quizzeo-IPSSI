import Icon from "./Icon.tsx";

interface IProps {
    id: string,
    label: string,
    help?: string,
    error?: string,
    children: React.ReactNode,
}

const Field: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <div className={"flex flex-col gap-2 w-full"}>
            <label htmlFor={props.id} className={"text-sm text-[#231A35]"}>{props.label}</label>
            {props.children}
            {(props.error || props.help) &&
                <p id={`${props.id}-message`}
                   className={`flex items-center gap-1 text-sm font-normal ${props.error ? "text-[#AF2429]" : "text-[#5F566F]"}`}>
                    {props.error && <Icon name="alert" size={16}/>}
                    {props.error || props.help}
                </p>}
        </div>
    )
}

export default Field
