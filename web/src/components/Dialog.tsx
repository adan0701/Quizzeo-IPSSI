import {useEffect, useId, useRef} from "react";
import DangerButton from "./DangerButton.tsx";
import TextButton from "./TextButton.tsx";

interface IProps {
    open: boolean,
    name: string,
    message: string,
    confirmName: string,
    onConfirm: () => void,
    onCancel: () => void,
}

const Dialog: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const id = useId();
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (props.open) ref.current?.showModal();
        else ref.current?.close();
    }, [props.open]);

    return (
        <dialog ref={ref} aria-labelledby={id} onClose={() => props.open && props.onCancel()}
                className={"m-auto w-120 max-w-[calc(100%-40px)] p-8 bg-white border border-[#E5E1ED] rounded-[20px] shadow-[0_16px_48px_#2B1F423D] backdrop:bg-[#2B1F42]/60"}>
            <h2 id={id} className={"font-bold text-[28px]/9 text-[#231A35]"}>{props.name}</h2>
            <p className={"mt-2 text-base font-normal text-[#5F566F]"}>{props.message}</p>
            <div className={"mt-6 flex flex-wrap items-center justify-end gap-3"}>
                <TextButton name="Annuler" onClick={props.onCancel}/>
                <DangerButton name={props.confirmName} onClick={props.onConfirm}/>
            </div>
        </dialog>
    )
}

export default Dialog
