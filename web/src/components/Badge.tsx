import Icon from "./Icon.tsx";

const GREEN = "bg-[#EDF9F2] border-[#2FA866] text-[#17693C]";
const RED = "bg-[#FEF1F1] border-[#F05A5B] text-[#AF2429]";
const ORANGE = "bg-[#FFF8EB] border-[#FAA71B] text-[#8A5200]";
const PURPLE = "bg-[#F5F3FA] border-[#8C73B4] text-[#553F7B]";

const BADGES = {
    "En cours d'écriture": {icon: "edit", color: ORANGE},
    "Lancé": {icon: "check", color: GREEN},
    "Terminé": {icon: "minus", color: PURPLE},
    "Actif": {icon: "check", color: GREEN},
    "Désactivé": {icon: "x", color: RED},
    "Bonne réponse": {icon: "check", color: GREEN},
    "Mauvaise réponse": {icon: "x", color: RED},
    "Sans réponse": {icon: "minus", color: ORANGE},
    "École": {icon: "school", color: PURPLE},
    "Entreprise": {icon: "building", color: PURPLE},
    "Utilisateur": {icon: "user", color: PURPLE},
    "Administrateur": {icon: "user", color: PURPLE},
} as const;

interface IProps {
    name: keyof typeof BADGES,
}

const Badge: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const badge = BADGES[props.name];

    return (
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-sm font-semibold whitespace-nowrap ${badge.color}`}>
            <Icon name={badge.icon} size={16}/>
            {props.name}
        </span>
    )
}

export default Badge
