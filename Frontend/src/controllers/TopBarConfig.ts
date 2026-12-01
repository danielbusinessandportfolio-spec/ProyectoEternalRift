export interface TopBarRouteConfig {

    showNavigation: boolean
    showLoginButton: boolean
    showBackButton: boolean

}

export const TOPBAR_CONFIG: Record<string, TopBarRouteConfig> = {

    "/": {
        showNavigation: true,
        showLoginButton: true,
        showBackButton: false
    },

    "/login": {
        showNavigation: false,
        showLoginButton: false,
        showBackButton: true
    },

    "/UserProfile": {
        showNavigation: true,
        showLoginButton: false,
        showBackButton: false
    },

    "/GameSearch": {
        showNavigation: false,
        showLoginButton: false,
        showBackButton: false
    },

    "/MatchResult": {
        showNavigation: false,
        showLoginButton: false,
        showBackButton: true
    }

}