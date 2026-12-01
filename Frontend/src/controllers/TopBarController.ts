export function goToHome(navigate: (path: string) => void): void {
    navigate("/")
}

export function goToRanking(navigate: (path: string) => void): void {
    navigate("/ranking")
}

export function goToMatches(navigate: (path: string) => void): void {
    navigate("/matches")
}

export function openLogin(navigate: (path: string) => void): void {
    navigate("/login")
}