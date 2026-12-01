import authImage from "@/assets/auth-image.png";

export default function LoginFormHeader() {
    return (
        <div className="auth-container">

            <div className="auth-left">
                <img
                    className="auth-image"
                    src={authImage}
                    alt="Auth visual"
                />
            </div>

            <div className="auth-right">
                <div className="auth-title">
                    Bienvenido
                </div>

                <div className="auth-subtitle">
                    Inicia sesión o crea tu cuenta
                </div>
            </div>

        </div>
    );
}