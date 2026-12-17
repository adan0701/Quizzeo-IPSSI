export type Role = "user" | "school" | "enterprise" | "admin";
export type QuizStatus = "draft" | "launched" | "finished";
export type QuestionType = "qcm" | "free";

export interface IUser {
    id: number,
    mail: string,
    first_name: string,
    last_name: string,
    role: Role,
}

export interface IOwnedQuiz {
    id: number,
    title: string,
    status: QuizStatus,
    is_active: boolean,
    link_token: string,
    created_at: string,
    attempts_count: number,
}

export interface IAnsweredQuiz {
    id: number,
    title: string,
    status: QuizStatus,
    score: number | null,
    answered_at: string,
    owner_first_name: string,
    owner_last_name: string,
    total_points: number | null,
}

export interface IEditorQuestion {
    id: number,
    label: string,
    type: QuestionType,
    points: number | null,
    choices: { id: number, label: string, is_correct: boolean }[],
}

export interface IEditorQuiz {
    title: string,
    status: QuizStatus,
    is_active: boolean,
    link_token: string,
    questions: IEditorQuestion[],
}

export interface INewQuestion {
    label: string,
    type: QuestionType,
    choices: string[],
    correct: number | null,
    points: number | null,
}

export interface IParticipant {
    first_name: string,
    last_name: string,
    score: number | null,
    answered_at: string,
}

export interface IChoiceResult {
    question_id: number,
    question_label: string,
    choice_id: number,
    choice_label: string,
    answers_count: number,
    percentage: number,
}

export interface IFreeAnswer {
    question_id: number,
    question_label: string,
    free_text: string,
    first_name: string,
    last_name: string,
}

export interface IResults {
    title: string,
    participants: IParticipant[],
    total_points?: number,
    choices?: IChoiceResult[],
    free_answers?: IFreeAnswer[],
}

export interface IPlayQuestion {
    id: number,
    label: string,
    type: QuestionType,
    points: number | null,
    choices: { id: number, label: string }[],
}

export interface IPlayQuiz {
    title: string,
    questions: IPlayQuestion[],
}

export interface IAdminUser {
    id: number,
    mail: string,
    first_name: string,
    last_name: string,
    role: Role,
    is_active: boolean,
    created_at: string,
    last_seen_at: string | null,
}

export interface IAdminQuiz {
    id: number,
    title: string,
    status: QuizStatus,
    is_active: boolean,
    created_at: string,
    owner_id: number,
    first_name: string,
    last_name: string,
    attempts_count: number,
}

export interface IAdminStats {
    users_count: number,
    online_count: number,
    quizzes_count: number,
    launched_count: number,
}

export interface IAdminData {
    users: IAdminUser[],
    quizzes: IAdminQuiz[],
    stats: IAdminStats,
}

export const PAGE_SIZE = 20;

export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
    }
}

async function request<T>(path: string, body?: Record<string, string>): Promise<T> {
    let response: Response;
    let data;
    try {
        response = await fetch(`/api${path}`, body && {method: "POST", body: new URLSearchParams(body)});
        data = await response.json();
    } catch {
        throw new ApiError("Veuillez réessayer.", 0);
    }

    if (!response.ok) throw new ApiError(data.error ?? "Une erreur est survenue.", response.status);
    return data;
}

export const getProfile = () => request<IUser>("/users/profile/profile.php");

export const logout = () => request<{ message: string }>("/users/logout/logout.php", {});

export const login = (email: string, password: string) =>
    request<{ id: number, role: Role }>("/users/login/login.php", {email, password});

export const getCaptcha = () => request<{ question: string }>("/users/register/captcha.php");

export const register = (form: {
    email: string,
    first_name: string,
    last_name: string,
    password: string,
    role: Exclude<Role, "admin">,
    captcha: string,
}) => request<{ message: string }>("/users/register/register.php", form);

export const getOwnedQuizzes = (page: number) =>
    request<{ quizzes: IOwnedQuiz[] }>(`/quizzes/list.php?page=${page}`);

export const getAnsweredQuizzes = (page: number) =>
    request<{ quizzes: IAnsweredQuiz[] }>(`/quizzes/history.php?page=${page}`);

export const getQuiz = (token: string) =>
    request<IPlayQuiz>(`/quizzes/play.php?token=${encodeURIComponent(token)}`);

export const submitQuiz = (token: string, answers: Record<number, string>) =>
    request<{ score: number | null }>("/quizzes/play.php", {
        token,
        ...Object.fromEntries(Object.entries(answers).map(([id, answer]) => [`answers[${id}]`, answer])),
    });

export const getAdminData = (page: number) => request<IAdminData>(`/users/admin/admin-manager.php?page=${page}`);

export const setAccess = (type: "user" | "quiz", id: number, isActive: boolean) =>
    request<{ message: string }>("/users/admin/admin-manager.php", {type, id: String(id), is_active: String(isActive)});

export const createQuiz = (title: string) => request<{ id: number }>("/quizzes/create.php", {title});

export const addQuestion = (quizId: number, question: INewQuestion) =>
    request<{ id: number }>("/quizzes/questions.php", {
        quiz_id: String(quizId),
        label: question.label,
        type: question.type,
        ...(question.type === "qcm" ? Object.fromEntries(question.choices.map((choice, index) => [`choices[${index}]`, choice])) : {}),
        ...(question.points === null ? {} : {points: String(question.points)}),
        ...(question.correct === null ? {} : {correct_choice: String(question.correct)}),
    });

export const getEditorQuiz = (quizId: number) => request<IEditorQuiz>(`/quizzes/questions.php?quiz_id=${quizId}`);

export const getResults = (quizId: number) => request<IResults>(`/quizzes/results.php?quiz_id=${quizId}`);

export const updateProfile = (form: {
    email: string,
    first_name: string,
    last_name: string,
    current_password: string,
    new_password: string,
}) => request<{ message: string }>("/users/profile/profile.php", form);

export const setQuizStatus = (quizId: number, status: Exclude<QuizStatus, "draft">) =>
    request<{ status: QuizStatus }>("/quizzes/status.php", {quiz_id: String(quizId), status});
