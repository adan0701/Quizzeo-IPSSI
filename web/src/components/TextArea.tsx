import {useId} from "react";
import Field from "./Field.tsx";
import {FIELD_STYLE} from "../utils/constants.ts";

interface IProps {
    label: string,
    value: string,
    onChange: (value: string) => void,
    help?: string,
    error?: string,
    disabled?: boolean,
}

const TextArea: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();

    return (
        <Field id={id} label={props.label} help={props.help} error={props.error}>
            <textarea id={id} value={props.value} disabled={props.disabled}
                      onChange={(e) => props.onChange(e.target.value)}
                      aria-invalid={!!props.error} aria-describedby={`${id}-message`}
                      className={`${FIELD_STYLE} min-h-24`}/>
        </Field>
    )
}

export default TextArea
