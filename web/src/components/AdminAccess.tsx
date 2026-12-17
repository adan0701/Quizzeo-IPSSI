import {useState} from "react";
import {type ApiError, setAccess} from "../utils/api.ts";
import Alert from "./Alert.tsx";
import Dialog from "./Dialog.tsx";

interface ITarget {
    id: number,
    name: string,
}

interface IProps {
    type: "user" | "quiz",
    onChange: (id: number, isActive: boolean) => void,
    children: (toggle: (target: ITarget, isActive: boolean) => void) => React.ReactNode,
}

const TEXTS = {
    user: {
        message: "Cette personne ne pourra plus se connecter. Vous pourrez réactiver son compte à tout moment.",
        confirm: "Désactiver le compte",
    },
    quiz: {
        message: "Les participants ne pourront plus y répondre. Son propriétaire le verra toujours.",
        confirm: "Désactiver le quiz",
    },
} as const;

const AdminAccess: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const [pending, setPending] = useState<ITarget | null>(null);
    const [error, setError] = useState("");

    const save = async (target: ITarget, isActive: boolean) => {
        setPending(null);
        props.onChange(target.id, isActive);
        try {
            await setAccess(props.type, target.id, isActive);
            setError("");
        } catch (e) {
            props.onChange(target.id, !isActive);
            setError((e as ApiError).message);
        }
    };

    const toggle = (target: ITarget, isActive: boolean) => {
        if (isActive) save(target, true);
        else setPending(target);
    };

    return (
        <>
            {error && <Alert type="error" name="La modification n'a pas été enregistrée" message={error}/>}
            {props.children(toggle)}
            <Dialog open={pending !== null} name={`Désactiver « ${pending?.name ?? ""} » ?`}
                    message={TEXTS[props.type].message} confirmName={TEXTS[props.type].confirm}
                    onConfirm={() => pending && save(pending, false)} onCancel={() => setPending(null)}/>
        </>
    )
}

export default AdminAccess
