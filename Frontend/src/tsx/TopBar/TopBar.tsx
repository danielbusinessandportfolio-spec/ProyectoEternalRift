import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { SEO_MAP, DEFAULT_SEO } from "../../seo/seoMap";
import { useSEO } from "../../hooks/useSEO";
import { NAV_ITEMS } from "./MenuItems";

import {
    getCurrentUser,
    hasValidUser,
    clearCurrentUser,
    subscribeToUserUpdates,
} from "../../controllers/userData";

import "@/styles/main/TopBar/TopBar.css";
import "@/styles/main/TopBar/TopBar.Brand.css";
import "@/styles/main/TopBar/TopBar.Buttom.css";
import "@/styles/main/TopBar/TopBar.Right.css";

type NavItem = {
    label: string;
    path: string;
};

export default function TopBar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [, forceUpdate] = useState(0);

    useEffect(() => {
        return subscribeToUserUpdates(() => {
            forceUpdate(v => v + 1);
        });
    }, []);

    const seo = SEO_MAP[location.pathname] ?? DEFAULT_SEO;
    useSEO(seo);

    const topBarConfig: Record<
        string,
        {
            showNavigation: boolean;
            showLoginButton: boolean;
            showBackButton: boolean;
            showStoreButton: boolean;
        }
    > = {
        "/": {
            showNavigation: true,
            showLoginButton: true,
            showBackButton: false,
            showStoreButton: false,
        },

        "/login": {
            showNavigation: true,
            showLoginButton: false,
            showBackButton: true,
            showStoreButton: true,
        },

        "/UserProfile": {
            showNavigation: true,
            showLoginButton: true,
            showBackButton: false,
            showStoreButton: true,
        },

        "/GameSearch": {
            showNavigation: false,
            showLoginButton: false,
            showBackButton: false,
            showStoreButton: false,
        },

        "/MatchResult": {
            showNavigation: false,
            showLoginButton: false,
            showBackButton: true,
            showStoreButton: true,
        },

        "/store": {
            showNavigation: true,
            showLoginButton: true,
            showBackButton: false,
            showStoreButton: false,
        },

        "/MatchList": {
            showNavigation: true,
            showLoginButton: true,
            showBackButton: false,
            showStoreButton: true,
        },
    };

    const config =
        topBarConfig[location.pathname] ??
        topBarConfig["/"];

    const NAV_BY_ROUTE: Record<string, NavItem[]> = {
        "/": [
            NAV_ITEMS.historia,
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
        ],

        "/login": [
            NAV_ITEMS.historia,
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
        ],

        "/UserProfile": [
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
            NAV_ITEMS.partidas,
        ],

        "/GameSearch": [
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
        ],

        "/MatchResult": [
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
        ],

        "/store": [
            NAV_ITEMS.historia,
            NAV_ITEMS.ranking,
        ],

        "/ranking": [
            NAV_ITEMS.historia,
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
        ],

        "/MatchList": [
            NAV_ITEMS.ranking,
            NAV_ITEMS.store,
            NAV_ITEMS.historia
        ],
    };

    const currentNav =
        NAV_BY_ROUTE[location.pathname] ?? [];

    const handleLogout = () => {
        clearCurrentUser();
        navigate("/");
    };

    return (
        <header className="topbar">
            <button
                className="brand-container"
                onClick={() => navigate("/")}
            >
                <span>Eternal Rift</span>
            </button>

            {config.showNavigation && (
                <div className="topbar-center">
                    {currentNav.map((item) => (
                        <button
                            key={item.path}
                            className="topbar-button"
                            onClick={() => navigate(item.path)}
                        >
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            )}

            <div className="topbar-right">
                {config.showBackButton && (
                    <button
                        className="right-container"
                        onClick={() => navigate(-1)}
                    >
                        <span>Volver</span>
                    </button>
                )}

                {config.showLoginButton &&
                    (location.pathname === "/UserProfile" ? (
                        <button
                            className="right-container"
                            onClick={handleLogout}
                        >
                            <span>Logout</span>
                        </button>
                    ) : hasValidUser() ? (
                        <button
                            className="right-container"
                            onClick={() => navigate("/UserProfile")}
                        >
                            <span>{getCurrentUser().username}</span>
                        </button>
                    ) : (
                        <button
                            className="right-container"
                            onClick={() => navigate("/login")}
                        >
                            <span>Login</span>
                        </button>
                    ))}
            </div>
        </header>
    );
}