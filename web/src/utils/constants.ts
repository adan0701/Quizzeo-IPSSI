export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  CREATE_QUIZ: '/create',
  SHARE_QUIZ: '/share/:token',
  QUIZ: '/quiz/:token',
  QUIZ_NOT_FOUND: '/408',
  SCORE_HISTORY: '/score-history',
  DASHBOARD_QUIZ: '/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_QUIZZES: '/admin/quizzes',
  SCHOOL_NOTES: '/notes',
  DEACTIVATED_QUIZ: '/deactivated',
  ENTERPRISE_DASHBOARD: '/enterprise-dashboard',
} as const;

export const FIELD_STYLE = "w-full min-h-12.5 px-4 py-3 rounded-xl border border-[#8C73B4] bg-white text-base font-normal text-[#231A35] outline-[#B5A6D0] focus:outline-4 focus:border-[#553F7B] focus:inset-ring focus:inset-ring-[#553F7B] aria-[invalid=true]:border-[#D4353A] aria-[invalid=true]:inset-ring aria-[invalid=true]:inset-ring-[#D4353A] disabled:bg-[#F3F1F7] disabled:border-[#E5E1ED] disabled:text-[#5F566F]";
