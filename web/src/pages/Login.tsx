import {useState} from "react";
import {Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import RedButton from "../components/RedButton.tsx";
import TextButton from "../components/TextButton.tsx";
import {type ApiError, login} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {getHomeRoute, getRedirect} from "../utils/redirect.ts";

const Login: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const redirect = getRedirect(location.state);
    const {user, refreshUser} = useOutletContext<ILayoutContext>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<ApiError>();
    const [sending, setSending] = useState(false);

    if (user) return <Navigate to={redirect ?? getHomeRoute(user)} replace/>;

    const required = (value: string) => submitted && value.trim() === "" ? "Ce champ est obligatoire." : undefined;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        if (email.trim() === "" || password === "") return;

        setSending(true);
        setError(undefined);
        try {
            await login(email, password);
            await refreshUser();
            if (redirect) navigate(redirect, {replace: true});
            else setSending(false);
        } catch (e) {
            setError(e as ApiError);
            setSending(false);
        }
    };

    return (
        <div className={"w-full max-w-130 mx-auto flex flex-col gap-6"}>
            {error?.status === 403 &&
                <Alert type="error" name="Votre compte est désactivé"
                       message="L'administrateur a bloqué l'accès à ce compte. Contactez-le pour le réactiver."/>}
            {error && error.status !== 403 && <Alert type="error" name="Connexion impossible" message={error.message}/>}

            <section className={"w-full p-6 lg:p-10 flex flex-col gap-6 bg-white border-2 border-[#8C73B4] rounded-[20px] shadow-[6px_6px_0_#DBD5E8]"}>
                <h1 className={"font-bold text-[28px]/10 lg:text-[40px]/12"}>Se connecter</h1>

                <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-5"}>
                    <Input label="Adresse e-mail" type="email" value={email} onChange={setEmail} error={required(email)}/>
                    <Input label="Mot de passe" type="password" value={password} onChange={setPassword} error={required(password)}/>
                    <RedButton type="submit" name={sending ? "Connexion..." : "Se connecter"} disabled={sending}/>
                </form>

                <div className={"flex justify-center"}>
                    <TextButton name="Créer un compte" onClick={() => navigate(ROUTES.SIGNUP, {state: location.state})}/>
                </div>
            </section>
        </div>
    )
}

export default Login
