import {Outlet, useOutletContext} from "react-router";
import NotFound from "../pages/NotFound.tsx";
import type {ILayoutContext} from "./Layout.tsx";

const AdminGuard: () => React.JSX.Element = () => {
    const context = useOutletContext<ILayoutContext>();

    if (!context.user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (context.user.role !== "admin") return <NotFound/>;

    return <Outlet context={context}/>;
}

export default AdminGuard
