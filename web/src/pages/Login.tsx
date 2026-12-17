import {useState} from "react";
import {Link, Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import RedButton from "../components/RedButton.tsx";
import {type ApiError, login} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {getRedirect} from "../utils/redirect.ts";

const Login: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const redirect = getRedirect(location.state);
    const {user, refreshUser} = useOutletContext<ILayoutContext>();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    if (user) return <Navigate to={redirect} replace/>;

    const required = (value: string) => submitted && value.trim() === "" ? "Ce champ est obligatoire." : undefined;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        if (email.trim() === "" || password === "") return;

        setSending(true);
        setError("");
        try {
            await login(email, password);
            await refreshUser();
            navigate(redirect, {replace: true});
        } catch (e) {
            setError((e as ApiError).message);
            setSending(false);
        }
    };

    return (
        <div className={"flex justify-center"}>
            <section className={"w-full max-w-120 p-6 lg:p-8 flex flex-col gap-6 bg-white border-2 border-[#8C73B4] rounded-3xl shadow-[6px_6px_0_#DBD5E8]"}>
                <div className={"flex flex-col gap-2"}>
                    <h1 className={"font-bold text-[28px]/10 lg:text-[36px]/12"}>Connexion</h1>
                    <p className={"text-lg font-normal text-[#5F566F]"}>Retrouve tes quiz et tes scores.</p>
                </div>

                {error && <Alert type="error" name="Connexion impossible" message={error}/>}

                <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-5"}>
                    <Input label="Adresse mail" type="email" value={email} onChange={setEmail} error={required(email)}/>
                    <Input label="Mot de passe" type="password" value={password} onChange={setPassword} error={required(password)}/>
                    <RedButton type="submit" name={sending ? "Connexion..." : "Se connecter"} disabled={sending}/>
                </form>

                <p className={"text-base font-normal text-[#5F566F]"}>
                    Pas encore de compte ? <Link to={ROUTES.SIGNUP} state={location.state} className={"font-semibold text-[#6F559B] underline"}>Crée-en un</Link>
                </p>
            </section>
        </div>
    )
}

export default Login
