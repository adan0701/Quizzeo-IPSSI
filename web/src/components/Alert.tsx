import Icon from "./Icon.tsx";

const TYPES = {
    info: {icon: "help", box: "bg-[#F5F3FA] border-[#8C73B4]", text: "text-[#553F7B]"},
    success: {icon: "check", box: "bg-[#EDF9F2] border-[#2FA866]", text: "text-[#17693C]"},
    warning: {icon: "alert", box: "bg-[#FFF8EB] border-[#FAA71B]", text: "text-[#8A5200]"},
    error: {icon: "alert", box: "bg-[#FEF1F1] border-[#F05A5B]", text: "text-[#AF2429]"},
} as const;

interface IProps {
    type: keyof typeof TYPES,
    name: string,
    message: string,
}

const Alert: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const type = TYPES[props.type];

    return (
        <div role={props.type === "error" ? "alert" : "status"}
             className={`w-full p-4 flex gap-3 rounded-xl border ${type.box} ${type.text}`}>
            <Icon name={type.icon}/>
            <div className={"flex flex-col gap-1 text-base"}>
                <p>{props.name}</p>
                <p className={"font-normal text-[#231A35]"}>{props.message}</p>
            </div>
        </div>
    )
}

export default Alert
