interface IProps {
    name: string,
    description?: string,
}

const PageTitle: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <div className={"flex flex-col gap-2"}>
            <h1 className={"font-bold text-[28px]/10 lg:text-[40px]/12"}>{props.name}</h1>
            {props.description && <p className={"text-lg font-normal text-[#5F566F]"}>{props.description}</p>}
        </div>
    )
}

export default PageTitle
