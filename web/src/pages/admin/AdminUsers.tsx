import AdminAccess from "../../components/AdminAccess.tsx";
import AdminListFooter from "../../components/AdminListFooter.tsx";
import Badge from "../../components/Badge.tsx";
import PageTitle from "../../components/PageTitle.tsx";
import StatCard from "../../components/StatCard.tsx";
import Switch from "../../components/Switch.tsx";
import Table from "../../components/Table.tsx";
import {formatLastSeen, ROLE_LABELS} from "../../utils/labels.ts";
import {useAdminData} from "../../utils/useAdminData.ts";

const AdminUsers: () => React.JSX.Element = () => {
    const list = useAdminData((data) => data.users);
    const stats = list.stats;

    return (
        <>
            <PageTitle name="Utilisateurs" description="Activez ou désactivez un compte. Un compte désactivé ne peut plus se connecter."/>

            {stats &&
                <section className={"grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"}>
                    <StatCard name="Comptes créés" value={stats.users_count}/>
                    <StatCard name="Utilisateurs en ligne" value={stats.online_count}/>
                    <StatCard name="Quiz créés" value={stats.quizzes_count}/>
                    <StatCard name="Quiz lancés" value={stats.launched_count}/>
                </section>}

            <AdminAccess type="user" onChange={list.setActive}>
                {(toggle) => list.items.length > 0 &&
                    <Table columns={["Nom", "Adresse e-mail", "Rôle", "Connexion", "Statut", "Accès"]}
                           rows={list.items.map((user) => {
                               const name = `${user.first_name} ${user.last_name}`.trim();
                               const active = list.isActive(user);
                               return [
                                   name,
                                   user.mail,
                                   <Badge name={ROLE_LABELS[user.role]}/>,
                                   formatLastSeen(user.last_seen_at),
                                   <Badge name={active ? "Actif" : "Désactivé"}/>,
                                   user.role === "admin" ? "" :
                                       <Switch label={`Accès de ${name}`} checked={active}
                                               onChange={(checked) => toggle({id: user.id, name}, checked)}/>,
                               ];
                           })}/>}
            </AdminAccess>

            <AdminListFooter error={list.error} loading={list.loading} hasMore={list.hasMore}
                             empty={list.items.length === 0} emptyText="Aucun compte pour le moment."
                             onRetry={list.retry} onMore={list.loadMore}/>
        </>
    )
}

export default AdminUsers
