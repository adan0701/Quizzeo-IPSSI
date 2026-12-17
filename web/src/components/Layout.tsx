import {useCallback, useEffect, useState} from "react";
import {Outlet, useLocation, useNavigate} from "react-router";
import {ApiError, getProfile, type IUser, logout} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import type {IRedirectState} from "../utils/redirect.ts";
import Alert from "./Alert.tsx";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";

const LINKS = [
    {name: "Catalogue", to: ROUTES.HOME},
    {name: "Créer un quiz", to: ROUTES.CREATE_QUIZ},
];

const ADMIN_LINKS = [
    {name: "Utilisateurs", to: ROUTES.ADMIN_USERS},
    {name: "Quiz", to: ROUTES.ADMIN_QUIZZES},
];

export interface ILayoutContext {
    user: IUser | null | undefined,
    refreshUser: () => Promise<void>,
}

const Layout: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const onAuthPage = location.pathname === ROUTES.LOGIN || location.pathname === ROUTES.SIGNUP;
    const redirectState: IRedirectState = onAuthPage ? location.state : {from: location.pathname + location.search};
    const [user, setUser] = useState<IUser | null>();
    const [error, setError] = useState("");

    const refreshUser = useCallback(async () => {
        try {
            setUser(await getProfile());
            setError("");
        } catch (e) {
            if ((e as ApiError).status === 401) setUser(null);
            else setError((e as ApiError).message);
        }
    }, []);

    useEffect(() => {
        getProfile().then(setUser).catch((e: ApiError) => {
            if (e.status === 401) setUser(null);
            else setError(e.message);
        });
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            setError("");
            setUser(null);
            navigate(ROUTES.HOME);
        } catch (e) {
            setError((e as ApiError).message);
        }
    };

    return (
        <div className={"min-h-screen flex flex-col bg-[#FBFAFD] text-[#231A35]"}>
            <Header links={user?.role === "admin" ? ADMIN_LINKS : LINKS}
                    userName={user ? `${user.first_name} ${user.last_name}` : undefined}
                    onLogout={user ? handleLogout : undefined}
                    onLogin={user === null ? () => navigate(ROUTES.LOGIN, {state: redirectState}) : undefined}
                    onRegister={user === null ? () => navigate(ROUTES.SIGNUP, {state: redirectState}) : undefined}/>

            <main className={"grow w-full max-w-360 mx-auto px-5 lg:px-20 py-8 lg:py-16 flex flex-col gap-8 lg:gap-12"}>
                {error && <Alert type="error" name="Une erreur est survenue" message={error}/>}
                <Outlet context={{user, refreshUser} satisfies ILayoutContext}/>
            </main>

            <Footer/>
        </div>
    )
}

export default Layout
