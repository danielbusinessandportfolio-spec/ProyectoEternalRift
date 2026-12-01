export type PlayerStatusType =
    | "DISPONIBLE"
    | "AUSENTE"
    | "NO MOLESTAR"
    | "DESCONECTADO";

export type PlayerStatusProps = {
    isOpen: boolean;
    onStatusChange: (status: PlayerStatusType) => void;
    onClose: () => void;
};