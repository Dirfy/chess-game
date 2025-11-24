import { cn } from "@/lib/utils";
import { Pawn, Knight, Bishop, Rook, Queen, King } from "./ChessIcons";

interface PieceProps {
    type: string;
    color: string;
    className?: string;
}

const PIECE_ICONS: Record<string, React.ComponentType<any>> = {
    p: Pawn,
    n: Knight,
    b: Bishop,
    r: Rook,
    q: Queen,
    k: King,
};

export const Piece = ({ type, color, className }: PieceProps) => {
    const Icon = PIECE_ICONS[type.toLowerCase()];

    if (!Icon) return null;

    return (
        <div className={cn("w-full h-full p-1 sm:p-2", color === 'b' && "rotate-180", className)}>
            <Icon
                className="w-full h-full drop-shadow-md"
                fillColor={color === 'w' ? "#ffffff" : "#000000"}
                strokeColor={color === 'w' ? "#000000" : "#ffffff"}
            />
        </div>
    );
};
