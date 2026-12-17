import {useEffect, useId, useState} from "react";
import {Link, Navigate, useLocation, useNavigate, useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import type {IconName} from "../components/Icon.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import RedButton from "../components/RedButton.tsx";
import RoleCard from "../components/RoleCard.tsx";
import {type ApiError, getCaptcha, login, register, type Role} from "../utils/api.ts";
import {ROUTES} from "../utils/constants.ts";
import {getRedirect} from "../utils/redirect.ts";

const ROLES: { role: Exclude<Role, "admin">, name: string, detail: string, icon: IconName }[] = [
    {role: "user", name: "Utilisateur", detail: "Je réponds aux quiz qu'on me partage.", icon: "user"},
    {role: "school", name: "École", detail: "Je crée des quiz notés pour mes élèves.", icon: "school"},
    {role: "enterprise", name: "Entreprise", detail: "Je crée des questionnaires sans note.", icon: "building"},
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

    if (user) return <Navigate to={redirect} replace/>;

    const set = (field: keyof typeof form) => (value: string) => setForm({...form, [field]: value});

    const errors = {
        first_name: form.first_name.trim() === "" ? "Ce champ est obligatoire." : undefined,
        last_name: form.last_name.trim() === "" ? "Ce champ est obligatoire." : undefined,
        email: !/^\S+@\S+\.\S+$/.test(form.email.trim()) ? "Saisis une adresse mail valide." : undefined,
        password: form.password === "" ? "Ce champ est obligatoire."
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
            navigate(redirect, {replace: true});
        } catch {
            navigate(ROUTES.LOGIN, {state: location.state});
        }
    };

    return (
        <div className={"flex justify-center"}>
            <section className={"w-full max-w-160 p-6 lg:p-8 flex flex-col gap-6 bg-white border-2 border-[#F05A5B] rounded-3xl shadow-[6px_6px_0_#FACDCD]"}>
                <div className={"flex flex-col gap-2"}>
                    <h1 className={"font-bold text-[28px]/10 lg:text-[36px]/12"}>Créer un compte</h1>
                    <p className={"text-lg font-normal text-[#5F566F]"}>Réponds à des quiz ou crée les tiens.</p>
                </div>

                {error && <Alert type="error" name="Inscription impossible" message={error}/>}

                <form noValidate onSubmit={handleSubmit} className={"flex flex-col gap-5"}>
                    <fieldset className={"flex flex-col gap-2"}>
                        <legend className={"mb-2 text-sm text-[#231A35]"}>Tu es</legend>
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
                    <Input label="Adresse mail" type="email" value={form.email} onChange={set("email")} error={shown("email")}/>
                    <div className={"grid sm:grid-cols-2 gap-5"}>
                        <Input label="Mot de passe" type="password" value={form.password} onChange={set("password")} error={shown("password")}/>
                        <Input label="Confirme le mot de passe" type="password" value={form.confirmation}
                               onChange={set("confirmation")} error={shown("confirmation")}/>
                    </div>

                    <div className={"flex flex-col sm:flex-row sm:items-end gap-3"}>
                        <Input label={captcha ? `Vérification : combien font ${captcha} ?` : "Vérification : chargement..."}
                               value={form.captcha} onChange={set("captcha")} error={shown("captcha")} disabled={!captcha}/>
                        <div className={"shrink-0 flex flex-col"}>
                            <PurpleButton name="Autre calcul" onClick={newCaptcha}/>
                        </div>
                    </div>

                    <RedButton type="submit" name={sending ? "Création..." : "Créer mon compte"} disabled={sending || !captcha}/>
                </form>

                <p className={"text-base font-normal text-[#5F566F]"}>
                    Déjà un compte ? <Link to={ROUTES.LOGIN} state={location.state} className={"font-semibold text-[#6F559B] underline"}>Connecte-toi</Link>
                </p>
            </section>
        </div>
    )
}

export default Signup
