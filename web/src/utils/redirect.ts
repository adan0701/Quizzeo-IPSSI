import type {IUser} from "./api.ts";
import {ROUTES} from "./constants.ts";

export interface IRedirectState {
    from?: string,
}

export const getHomeRoute = (user: IUser): string => {
    if (user.role === "admin") return ROUTES.ADMIN_USERS;
    if (user.role === "user") return ROUTES.MY_ANSWERS;
    return ROUTES.MY_QUIZZES;
};

export const getRedirect = (state: unknown): string | undefined => {
    const from = (state as IRedirectState | null)?.from;
    const valid = typeof from === "string" && from.startsWith("/") && !from.startsWith("//")
        && from !== ROUTES.LOGIN && from !== ROUTES.SIGNUP && from !== ROUTES.HOME;
    return valid ? from : undefined;
};
