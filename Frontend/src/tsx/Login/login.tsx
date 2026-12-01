import "@/styles/login/login.css";
import "@/styles/login/login.dot.css";

import LoginCarousel from "./Login.Carousel";
import LoginForm from "./Login.Form";

import { useLoginController } from "./UseLogin.Controller";

export default function Login() {
    const login = useLoginController();

    return (
        <div className="dashboard-template_">

            <LoginCarousel
                banners={login.banners}
                currentBanner={login.currentBanner}
                setCurrentBanner={login.setCurrentBanner}
            />

            <LoginForm
                username={login.username}
                password={login.password}
                loading={login.loading}
                error={login.error}
                onUsernameChange={login.setUsername}
                onPasswordChange={login.setPassword}
                onLogin={login.onLogin}
                onRegister={login.onRegister}
            />

        </div>
    );
}