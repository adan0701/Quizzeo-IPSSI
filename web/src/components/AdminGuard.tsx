import {Navigate, Outlet, useLocation, useOutletContext} from "react-router";
import NotFound from "../pages/NotFound.tsx";
import {ROUTES} from "../utils/constants.ts";
import type {IRedirectState} from "../utils/redirect.ts";
import type {ILayoutContext} from "./Layout.tsx";

const AdminGuard: () => React.JSX.Element = () => {
    const context = useOutletContext<ILayoutContext>();
    const location = useLocation();

    if (context.user === undefined) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;
    if (context.user === null) return <Navigate to={ROUTES.LOGIN} replace state={{from: location.pathname} satisfies IRedirectState}/>;
    if (context.user.role !== "admin") return <NotFound/>;

    return <Outlet context={context}/>;
}

export default AdminGuard
