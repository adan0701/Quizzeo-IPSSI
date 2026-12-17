import {ROUTES} from "./constants.ts";

export interface IRedirectState {
    from?: string,
}

export const getRedirect = (state: unknown): string => {
    const from = (state as IRedirectState | null)?.from;
    const valid = typeof from === "string" && from.startsWith("/") && !from.startsWith("//")
        && from !== ROUTES.LOGIN && from !== ROUTES.SIGNUP;
    return valid ? from : ROUTES.HOME;
};
