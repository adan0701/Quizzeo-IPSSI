interface IProps {
    label: string,
    group: string,
    checked: boolean,
    onChange: () => void,
}

const Radio: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <label className={"size-12 shrink-0 flex items-center justify-center cursor-pointer"}>
            <input type="radio" name={props.group} checked={props.checked} onChange={props.onChange}
                   aria-label={props.label}
                   className={"appearance-none size-6 rounded-full border-2 border-[#8C73B4] bg-white cursor-pointer checked:bg-[#6F559B] checked:shadow-[inset_0_0_0_4px_white] outline-[#B5A6D0] focus-visible:outline-4"}/>
        </label>
    )
}

export default Radio
