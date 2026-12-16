import {useId} from "react";
import Field from "./Field.tsx";
import Icon from "./Icon.tsx";
import {FIELD_STYLE} from "../utils/constants.ts";

interface IProps {
    label: string,
    value: string,
    options: string[],
    onChange: (value: string) => void,
    help?: string,
    error?: string,
    disabled?: boolean,
}

const Select: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();

    return (
        <Field id={id} label={props.label} help={props.help} error={props.error}>
            <div className={"relative text-[#5F566F]"}>
                <select id={id} value={props.value} disabled={props.disabled}
                        onChange={(e) => props.onChange(e.target.value)}
                        aria-invalid={!!props.error} aria-describedby={`${id}-message`}
                        className={`${FIELD_STYLE} appearance-none pr-11`}>
                    {props.options.map((option) => <option key={option}>{option}</option>)}
                </select>
                <div className={"absolute right-4 inset-y-0 flex items-center pointer-events-none"}>
                    <Icon name="chevronDown" size={20}/>
                </div>
            </div>
        </Field>
    )
}

export default Select
