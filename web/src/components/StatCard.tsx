interface IProps {
    name: string,
    value: string | number,
}

const StatCard: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <div className={"w-full p-6 flex flex-col gap-1 bg-white border border-[#E5E1ED] rounded-[20px]"}>
            <p className={"font-outfit font-bold text-[40px]/12 text-[#231A35]"}>{props.value}</p>
            <p className={"text-base font-normal text-[#5F566F]"}>{props.name}</p>
        </div>
    )
}

export default StatCard
