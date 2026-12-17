import Alert from "./Alert.tsx";
import PurpleButton from "./PurpleButton.tsx";

interface IProps {
    error: string,
    loading: boolean,
    hasMore: boolean,
    empty: boolean,
    emptyText: string,
    onRetry: () => void,
    onMore: () => void,
}

const AdminListFooter: (props: IProps) => React.JSX.Element = (props: IProps) => {

    return (
        <>
            {props.error && <Alert type="error" name="Impossible de charger la liste" message={props.error}/>}
            {props.error &&
                <div className={"flex justify-center"}>
                    <PurpleButton name="Réessayer" onClick={props.onRetry}/>
                </div>}
            {props.loading && <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>}
            {!props.loading && !props.error && props.empty &&
                <p className={"text-base font-normal text-[#5F566F]"}>{props.emptyText}</p>}
            {props.hasMore &&
                <div className={"flex justify-center"}>
                    <PurpleButton name="Voir plus" onClick={props.onMore}/>
                </div>}
        </>
    )
}

export default AdminListFooter
