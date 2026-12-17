import {useState} from "react";
import {useOutletContext} from "react-router";
import Alert from "../components/Alert.tsx";
import Input from "../components/Input.tsx";
import type {ILayoutContext} from "../components/Layout.tsx";
import PageTitle from "../components/PageTitle.tsx";
import PurpleButton from "../components/PurpleButton.tsx";
import RedButton from "../components/RedButton.tsx";
import {type ApiError, type IUser, updateProfile} from "../utils/api.ts";

const CARD_STYLE = "w-full p-6 lg:p-10 flex flex-col gap-6 bg-white border border-[#E5E1ED] rounded-[20px]";

const checkName = (name: string) => {
    if (name.trim() === "") return "Ce champ est obligatoire.";
    return name.trim().length > 100 ? "100 caractères maximum." : undefined;
};

const checkNewPassword = (password: string) => {
    if (password === "") return "Ce champ est obligatoire.";
    if (password.length < 8) return "8 caractères minimum.";
    return new TextEncoder().encode(password).length > 72 ? "72 caractères maximum." : undefined;
};

interface IFormProps {
    user: IUser,
    onSaved: () => Promise<void>,
}

const InformationForm: (props: IFormProps) => React.JSX.Element = (props: IFormProps) => {
    const [form, setForm] = useState({first_name: props.user.first_name, last_name: props.user.last_name, email: props.user.mail, password: ""});
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);
    const emailChanged = form.email.trim().toLowerCase() !== props.user.mail;

    const set = (field: keyof typeof form) => (value: string) => {
        setForm({...form, [field]: value});
        setSaved(false);
    };

    const errors = {
        first_name: checkName(form.first_name),
        last_name: checkName(form.last_name),
        email: !/^\S+@\S+\.\S+$/.test(form.email.trim()) ? "Saisissez une adresse e-mail valide." : undefined,
        password: emailChanged && form.password === "" ? "Saisissez votre mot de passe actuel." : undefined,
    };
    const shown = (field: keyof typeof errors) => submitted ? errors[field] : undefined;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setError("");
        setSaved(false);
        if (Object.values(errors).some(Boolean)) return;
        setSending(true);
        try {
            await updateProfile({
                email: form.email.trim(),
                first_name: form.first_name.trim(),
                last_name: form.last_name.trim(),
                current_password: emailChanged ? form.password : "",
                new_password: "",
            });
            setForm({...form, password: ""});
            setSubmitted(false);
            setSaved(true);
            await props.onSaved();
        } catch (err) {
            setError((err as ApiError).message);
        }
        setSending(false);
    };

    return (
        <form noValidate onSubmit={handleSubmit} className={CARD_STYLE}>
            <h2 className={"font-bold text-2xl"}>Informations personnelles</h2>
            {saved && <Alert type="success" name="Vos informations sont enregistrées" message="Elles sont à jour sur tout le site."/>}
            {error && <Alert type="error" name="Vos informations ne sont pas enregistrées" message={error}/>}
            <div className={"flex flex-col sm:flex-row gap-6"}>
                <Input label="Prénom" value={form.first_name} onChange={set("first_name")} error={shown("first_name")}/>
                <Input label="Nom" value={form.last_name} onChange={set("last_name")} error={shown("last_name")}/>
            </div>
            <Input label="Adresse e-mail" type="email" value={form.email} onChange={set("email")} error={shown("email")}/>
            {emailChanged &&
                <Input label="Mot de passe actuel" type="password" value={form.password} onChange={set("password")}
                       help="Nécessaire pour changer d'adresse e-mail." error={shown("password")}/>}
            <div className={"flex"}>
                <RedButton type="submit" name={sending ? "Enregistrement..." : "Enregistrer mes informations"} disabled={sending}/>
            </div>
        </form>
    );
};

const PasswordForm: (props: IFormProps) => React.JSX.Element = (props: IFormProps) => {
    const [form, setForm] = useState({current: "", next: ""});
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);

    const set = (field: keyof typeof form) => (value: string) => {
        setForm({...form, [field]: value});
        setSaved(false);
    };

    const errors = {
        current: form.current === "" ? "Ce champ est obligatoire." : undefined,
        next: checkNewPassword(form.next),
    };
    const shown = (field: keyof typeof errors) => submitted ? errors[field] : undefined;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setError("");
        setSaved(false);
        if (Object.values(errors).some(Boolean)) return;
        setSending(true);
        try {
            await updateProfile({
                email: props.user.mail,
                first_name: props.user.first_name,
                last_name: props.user.last_name,
                current_password: form.current,
                new_password: form.next,
            });
            setForm({current: "", next: ""});
            setSubmitted(false);
            setSaved(true);
            await props.onSaved();
        } catch (err) {
            setError((err as ApiError).message);
        }
        setSending(false);
    };

    return (
        <form noValidate onSubmit={handleSubmit} className={CARD_STYLE}>
            <h2 className={"font-bold text-2xl"}>Mot de passe</h2>
            {saved && <Alert type="success" name="Votre mot de passe est modifié" message="Utilisez-le à votre prochaine connexion."/>}
            {error && <Alert type="error" name="Le mot de passe n'est pas modifié" message={error}/>}
            <Input label="Mot de passe actuel" type="password" value={form.current} onChange={set("current")} error={shown("current")}/>
            <Input label="Nouveau mot de passe" type="password" value={form.next} onChange={set("next")}
                   help="8 caractères minimum." error={shown("next")}/>
            <div className={"flex"}>
                <PurpleButton type="submit" name={sending ? "Enregistrement..." : "Changer mon mot de passe"} disabled={sending}/>
            </div>
        </form>
    );
};

const Profile: () => React.JSX.Element = () => {
    const {user, refreshUser} = useOutletContext<ILayoutContext>();

    if (!user) return <p role="status" className={"text-base font-normal text-[#5F566F]"}>Chargement...</p>;

    return (
        <div className={"w-full max-w-200 mx-auto flex flex-col gap-6"}>
            <PageTitle name="Mon profil"/>
            {user.role === "admin"
                ? <Alert type="info" name="Profil non modifiable" message="Le compte administrateur ne se modifie pas depuis cette page."/>
                : <>
                    <InformationForm key={user.id} user={user} onSaved={refreshUser}/>
                    <PasswordForm user={user} onSaved={refreshUser}/>
                </>}
        </div>
    );
};

export default Profile;
