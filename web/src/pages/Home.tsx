import {Navigate, useOutletContext} from "react-router";
import type {ILayoutContext} from "../components/Layout.tsx";
import {getHomeRoute} from "../utils/redirect.ts";

const Home: () => React.JSX.Element = () => {
    const {user} = useOutletContext<ILayoutContext>();

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;

    return <Navigate to={getHomeRoute(user)} replace/>;
}

export default Home
