import type {QuizStatus, Role} from "./api.ts";

export const STATUS_LABELS = {
    draft: "En cours d'écriture",
    launched: "Lancé",
    finished: "Terminé",
} as const satisfies Record<QuizStatus, string>;

export const ROLE_LABELS = {
    user: "Utilisateur",
    school: "École",
    enterprise: "Entreprise",
    admin: "Administrateur",
} as const satisfies Record<Role, string>;

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const formatLastSeen = (date: string | null, now = Date.now()): string => {
    if (!date) return "Jamais";
    const elapsed = now - new Date(date).getTime();
    if (elapsed < 5 * MINUTE) return "En ligne";
    if (elapsed < HOUR) return `Il y a ${Math.floor(elapsed / MINUTE)} min`;
    if (elapsed < DAY) return `Il y a ${Math.floor(elapsed / HOUR)} h`;
    if (elapsed < 2 * DAY) return "Hier";
    if (elapsed < 30 * DAY) return `Il y a ${Math.floor(elapsed / DAY)} jours`;
    if (elapsed < 365 * DAY) return `Il y a ${Math.floor(elapsed / (30 * DAY))} mois`;
    const years = Math.floor(elapsed / (365 * DAY));
    return `Il y a ${years} an${years > 1 ? "s" : ""}`;
};

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", {dateStyle: "long"});
const TIME_FORMAT = new Intl.DateTimeFormat("fr-FR", {timeStyle: "short"});

export const formatDateTime = (date: string) => `${DATE_FORMAT.format(new Date(date))}, ${TIME_FORMAT.format(new Date(date))}`;

export const formatDate = (date: string) => DATE_FORMAT.format(new Date(date));
