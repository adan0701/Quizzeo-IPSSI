import {useNavigate} from "react-router";
import {ROUTES} from "../utils/constants.ts";
import type {IconName} from "./Icon.tsx";
import RedButton from "./RedButton.tsx";

interface IProps {
    name: string,
    message: string,
    button: string,
    icon?: IconName,
}

const StatusCard: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const navigate = useNavigate();

    return (
        <section className={"w-full max-w-200 mx-auto p-6 lg:p-12 flex flex-col items-start gap-6 bg-white border-2 border-[#FAA71B] rounded-[20px] shadow-[6px_6px_0_#FDE4BA]"}>
            <div className={"flex flex-col gap-3"}>
                <h1 className={"font-bold text-[28px]/10 lg:text-[40px]/12"}>{props.name}</h1>
                <p className={"text-lg font-normal text-[#5F566F]"}>{props.message}</p>
            </div>
            <RedButton name={props.button} icon={props.icon} onClick={() => navigate(ROUTES.HOME)}/>
        </section>
    )
}

export default StatusCard
