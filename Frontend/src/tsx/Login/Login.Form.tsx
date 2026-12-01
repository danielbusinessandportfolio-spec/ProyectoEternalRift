import LoginFormHeader from "./Login.Form.Header";

interface Props {
    username: string;
    password: string;
    loading: boolean;
    error: string;

    onUsernameChange: (value: string) => void;
    onPasswordChange: (value: string) => void;

    onLogin: () => void;
    onRegister: () => void;
}

export default function LoginForm({
    username,
    password,
    loading,
    error,
    onUsernameChange,
    onPasswordChange,
    onLogin,
    onRegister,
}: Props) {
    return (
        <div className="dashboard-right">

            <form
                className="login-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    onLogin();
                }}
            >

                {/* HEADER SEPARADO */}
                <LoginFormHeader />

                {/* INPUTS */}
                <input
                    type="text"
                    placeholder="Usuario"
                    value={username}
                    onChange={(e) => onUsernameChange(e.target.value)}
                    disabled={loading}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => onPasswordChange(e.target.value)}
                    disabled={loading}
                />

                {/* ERROR */}
                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {/* BOTONES */}
                <div className="login-buttons">

                    <button type="submit" disabled={loading}>
                        {loading ? "Cargando..." : "Iniciar sesión"}
                    </button>

                    <button
                        type="button"
                        onClick={onRegister}
                        disabled={loading}
                    >
                        {loading ? "Cargando..." : "Registrarse"}
                    </button>

                </div>

            </form>

        </div>
    );
}