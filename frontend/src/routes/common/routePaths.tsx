export const isAuthRoute = (pathname: string): boolean => {
    return Object.values(AUTH_ROUTES).includes(pathname);
};

export const AUTH_ROUTES = {
    SIGN_IN: "/meetly",
    SIGN_UP: "/sign-up",
};

export const PROTECTED_ROUTES = {
    SITE_DATES: "/meetly/app/site-dates",
    EVENT_TYPES: "/meetly/app/event_types",
    INTEGRATIONS: "/meetly/app/integrations",
    AVAILBILITIY: "/meetly/app/availability/schedules",
    MEETINGS: "/meetly/app/scheduled_events",
};

export const PUBLIC_ROUTES = {
    USERS: "/meetly/app/users", // ✅ list of all users
    USER_EVENTS: "/:username",
    USER_SINGLE_EVENT: "/:username/:slug",
};
