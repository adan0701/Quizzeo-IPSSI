import type {INewQuestion, QuestionType} from "./api.ts";

const CHOICE_COUNT = 3;

export interface IQuestion {
    name: string,
    type: QuestionType,
    choices: string[],
    correct: number | null,
    points: string,
}

export interface IQuestionErrors {
    name?: string,
    choices: (string | undefined)[],
    correct?: string,
    points?: string,
}

export const TYPE_LABELS = {
    qcm: "Choix multiple",
    free: "Réponse libre",
} as const satisfies Record<QuestionType, string>;

export const emptyQuestion = (): IQuestion =>
    ({name: "", type: "qcm", choices: Array(CHOICE_COUNT).fill(""), correct: null, points: "1"});

export const isQuestionEmpty = (question: IQuestion) =>
    !question.name.trim() && question.choices.every((choice) => !choice.trim());

const MAX_TEXT_LENGTH = 255;

export const checkText = (text: string, empty: string) => {
    if (!text.trim()) return empty;
    return text.trim().length > MAX_TEXT_LENGTH ? `${MAX_TEXT_LENGTH} caractères maximum.` : undefined;
};

export const checkQuestion = (question: IQuestion, scored: boolean): IQuestionErrors => {
    const points = Number(question.points);
    const withChoices = question.type === "qcm";
    return {
        name: checkText(question.name, "Écrivez l'énoncé de la question."),
        choices: question.choices.map((choice) => withChoices ? checkText(choice, "Écrivez ce choix.") : undefined),
        correct: scored && question.correct === null ? "Cochez la bonne réponse." : undefined,
        points: !scored || (Number.isInteger(points) && points >= 1 && points <= 100) ? undefined : "Indiquez un nombre entre 1 et 100.",
    };
};

export const hasQuestionError = (errors: IQuestionErrors) =>
    !!errors.name || !!errors.correct || !!errors.points || errors.choices.some(Boolean);

export const toNewQuestion = (question: IQuestion, scored: boolean): INewQuestion => ({
    label: question.name.trim(),
    type: scored ? "qcm" : question.type,
    choices: question.choices.map((choice) => choice.trim()),
    correct: scored ? question.correct : null,
    points: scored ? Number(question.points) : null,
});
