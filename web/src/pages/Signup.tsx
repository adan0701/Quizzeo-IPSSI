import {useEffect, useId, useState} from "react";
import {Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import type {IconName} from "../components/Icon.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import RedButton from "../components/RedButton.tsx";
import RoleCard from "../components/RoleCard.tsx";
import TextButton from "../components/TextButton.tsx";
import {type ApiError, getCaptcha, login, register, type Role} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {getHomeRoute, getRedirect} from "../utils/redirect.ts";

const ROLES: { role: Exclude<Role, "admin">, name: string, detail: string, icon: IconName }[] = [
    {role: "school", name: "École", detail: "Quiz notés", icon: "school"},
    {role: "enterprise", name: "Entreprise", detail: "Enquêtes", icon: "building"},
    {role: "user", name: "Utilisateur", detail: "Répondre", icon: "user"},
];

const Signup: () => React.JSX.Element = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const redirect = getRedirect(location.state);
    const roleGroup = useId();
    const {user, refreshUser} = useOutletContext<ILayoutContext>();
    const [form, setForm] = useState({first_name: "", last_name: "", email: "", password: "", confirmation: "", captcha: ""});
    const [role, setRole] = useState<Exclude<Role, "admin">>("user");
    const [captcha, setCaptcha] = useState("");
    const [captchaKey, setCaptchaKey] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    useEffect(() => {
        let current = true;
        getCaptcha()
            .then((data) => current && setCaptcha(data.question))
            .catch((e: ApiError) => current && setError(e.message));
        return () => {
            current = false;
        };
    }, [captchaKey]);

    if (user) return <Navigate to={redirect ?? getHomeRoute(user)} replace/>;

    const set = (field: keyof typeof form) => (value: string) => setForm({...form, [field]: value});

    const errors = {
        first_name: form.first_name.trim() === "" ? "Ce champ est obligatoire." : undefined,
        last_name: form.last_name.trim() === "" ? "Ce champ est obligatoire." : undefined,
        email: !/^\S+@\S+\.\S+$/.test(form.email.trim()) ? "Saisissez une adresse e-mail valide." : undefined,
        password: form.password === "" ? "Ce champ est obligatoire."
            : form.password.length < 8 ? "8 caractères minimum."
            : new TextEncoder().encode(form.password).length > 72 ? "72 caractères maximum." : undefined,
        confirmation: form.confirmation !== form.password ? "Les mots de passe ne correspondent pas." : undefined,
        captcha: form.captcha.trim() === "" ? "Ce champ est obligatoire." : undefined,
    };
    const shown = (field: keyof typeof errors) => submitted ? errors[field] : undefined;

    const newCaptcha = () => {
        setCaptcha("");
        setForm((current) => ({...current, captcha: ""}));
        setCaptchaKey((key) => key + 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        if (Object.values(errors).some(Boolean)) return;

        setSending(true);
        setError("");
        try {
            await register({
                email: form.email,
                first_name: form.first_name,
                last_name: form.last_name,
                password: form.password,
                role,
                captcha: form.captcha,
            });
        } catch (e) {
            setError((e as ApiError).message);
            setSending(false);
            setSubmitted(false);
            newCaptcha();
            return;
        }

        try {
            await login(form.email, form.password);
            await refreshUser();
            if (redirect) navigate(redirect, {replace: true});
            else setSending(false);
        } catch {
            navigate(ROUTES.LOGIN, {state: location.state});
        }
    };

    return (
        <div className={"w-full max-w-160 mx-auto flex flex-col gap-6"}>
            {error && <Alert type="error" name="Inscription impossible" message={error}/>}

            <section className={"w-full p-6 lg:p-10 flex flex-col gap-6 bg-white border-2 border-[#F05A5B] rounded-[20px] shadow-[6px_6px_0_#FACDCD]"}>
                <h1 className={"font-bold text-[28px]/10 lg:text-[40px]/12"}>Créer un compte</h1>

                <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-5"}>
                    <fieldset className={"flex flex-col gap-2"}>
                        <legend className={"mb-2 text-sm text-[#231A35]"}>Je suis</legend>
                        <div className={"grid sm:grid-cols-3 gap-3"}>
                            {ROLES.map((item) =>
                                <RoleCard key={item.role} name={item.name} detail={item.detail} icon={item.icon}
                                          group={roleGroup} checked={role === item.role} onChange={() => setRole(item.role)}/>)}
                        </div>
                    </fieldset>

                    <div className={"grid sm:grid-cols-2 gap-5"}>
                        <Input label="Prénom" value={form.first_name} onChange={set("first_name")} error={shown("first_name")}/>
                        <Input label="Nom" value={form.last_name} onChange={set("last_name")} error={shown("last_name")}/>
                    </div>
                    <Input label="Adresse e-mail" type="email" value={form.email} onChange={set("email")} error={shown("email")}/>
                    <div className={"grid sm:grid-cols-2 gap-5"}>
                        <Input label="Mot de passe" type="password" value={form.password} onChange={set("password")}
                               help="8 caractères minimum." error={shown("password")}/>
                        <Input label="Confirmez le mot de passe" type="password" value={form.confirmation}
                               onChange={set("confirmation")} error={shown("confirmation")}/>
                    </div>

                    <div className={"p-4 flex flex-col sm:flex-row sm:items-start gap-3 bg-[#F3F1F7] rounded-xl"}>
                        <Input label={captcha ? `Vérification : combien font ${captcha} ?` : "Vérification : chargement..."}
                               value={form.captcha} onChange={set("captcha")} help="Cette question bloque les robots."
                               error={shown("captcha")} disabled={!captcha}/>
                        <div className={"shrink-0 flex flex-col sm:pt-7"}>
                            <PurpleButton name="Autre calcul" onClick={newCaptcha}/>
                        </div>
                    </div>

                    <RedButton type="submit" name={sending ? "Création..." : "Créer mon compte"} disabled={sending || !captcha}/>
                </form>

                <div className={"flex justify-center"}>
                    <TextButton name="J'ai déjà un compte" onClick={() => navigate(ROUTES.LOGIN, {state: location.state})}/>
                </div>
            </section>
        </div>
    )
}

export default Signup
