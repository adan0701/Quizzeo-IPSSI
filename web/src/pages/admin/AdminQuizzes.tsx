import AdminAccess from "../../components/AdminAccess.tsx";
import AdminListFooter from "../../components/AdminListFooter.tsx";
import Badge from "../../components/Badge.tsx";
import PageTitle from "../../components/PageTitle.tsx";
import Switch from "../../components/Switch.tsx";
import Table from "../../components/Table.tsx";
import {STATUS_LABELS} from "../../utils/labels.ts";
import {useAdminData} from "../../utils/useAdminData.ts";

const AdminQuizzes: () => React.JSX.Element = () => {
    const list = useAdminData((data) => data.quizzes);

    return (
        <>
            <PageTitle name="Quiz" description="Activez ou désactivez un quiz. Un quiz désactivé reste visible par son propriétaire."/>

            <AdminAccess type="quiz" onChange={list.setActive}>
                {(toggle) => list.items.length > 0 &&
                    <Table columns={["Titre", "Propriétaire", "Statut", "Réponses", "Accès"]}
                           rows={list.items.map((quiz) => [
                               quiz.title,
                               `${quiz.first_name} ${quiz.last_name}`.trim(),
                               <Badge name={STATUS_LABELS[quiz.status]}/>,
                               quiz.attempts_count,
                               <Switch label={`Accès au quiz ${quiz.title}`} checked={list.isActive(quiz)}
                                       onChange={(checked) => toggle({id: quiz.id, name: quiz.title}, checked)}/>,
                           ])}/>}
            </AdminAccess>

            <AdminListFooter error={list.error} loading={list.loading} hasMore={list.hasMore}
                             empty={list.items.length === 0} emptyText="Aucun quiz pour le moment."
                             onRetry={list.retry} onMore={list.loadMore}/>
        </>
    )
}

export default AdminQuizzes
