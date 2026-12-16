interface IProps {
    columns: string[],
    rows: React.ReactNode[][],
}

const Table: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <div className={"w-full overflow-x-auto bg-white border border-[#E5E1ED] rounded-[20px]"}>
            <table className={"w-full text-left text-base font-normal text-[#231A35]"}>
                <thead className={"bg-[#F3F1F7] text-sm text-[#5F566F]"}>
                <tr>
                    {props.columns.map((column) => <th key={column} scope="col" className={"p-4"}>{column}</th>)}
                </tr>
                </thead>
                <tbody>
                {props.rows.map((row, i) =>
                    <tr key={i} className={"border-t border-[#E5E1ED]"}>
                        {row.map((cell, j) => <td key={j} className={"p-4 first:font-semibold"}>{cell}</td>)}
                    </tr>)}
                </tbody>
            </table>
        </div>
    )
}

export default Table
