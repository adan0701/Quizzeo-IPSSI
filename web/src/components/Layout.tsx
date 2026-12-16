import {Outlet} from "react-router";
import {ROUTES} from "../utils/constants.ts";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";

const LINKS = [
    {name: "Catalogue", to: ROUTES.HOME},
    {name: "Créer un quiz", to: ROUTES.CREATE_QUIZ},
];

const Layout: () => React.JSX.Element = () => {

    return (
        <div className={"min-h-screen flex flex-col bg-[#FBFAFD] text-[#231A35]"}>
            <Header links={LINKS}/>

            <main className={"grow w-full max-w-360 mx-auto px-5 lg:px-20 py-8 lg:py-16 flex flex-col gap-8 lg:gap-12"}>
                <Outlet/>
            </main>

            <Footer/>
        </div>
    )
}

export default Layout
