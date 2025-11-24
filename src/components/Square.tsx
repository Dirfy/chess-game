import { type Square as SquareType } from 'chess.js';
import { cn } from "@/lib/utils";
import { Piece } from "./Piece";

interface SquareProps {
    square: SquareType;
    piece: { type: string; color: string } | null;
    isLight: boolean;
    isSelected: boolean;
    isPossibleMove: boolean;
    isLastMove?: boolean;
    isCheck?: boolean;
    onClick: () => void;
}

export const Square = ({
    square,
    piece,
    isLight,
    isSelected,
    isPossibleMove,
    isLastMove,
    isCheck,
    onClick,
}: SquareProps) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "w-full h-full flex items-center justify-center relative cursor-pointer",
                isLight ? "bg-stone-200" : "bg-stone-600",
                isSelected && "bg-yellow-200/80 ring-inset ring-4 ring-yellow-400",
                isLastMove && !isSelected && "bg-yellow-100/50",
                isCheck && "bg-red-400/80",
                "transition-colors duration-150"
            )}
            data-square={square}
        >
            {/* Rank/File labels for corners */}
            {square.endsWith('1') && (
                <span className={cn("absolute bottom-0.5 right-0.5 text-[10px] font-bold", isLight ? "text-stone-600" : "text-stone-200")}>
                    {square[0]}
                </span>
            )}
            {square.startsWith('a') && (
                <span className={cn("absolute top-0.5 left-0.5 text-[10px] font-bold", isLight ? "text-stone-600" : "text-stone-200")}>
                    {square[1]}
                </span>
            )}

            {/* Possible Move Indicator */}
            {isPossibleMove && !piece && (
                <div className="absolute w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-black/20" />
            )}
            {isPossibleMove && piece && (
                <div className="absolute inset-0 ring-inset ring-4 ring-black/20 rounded-sm" />
            )}

            {piece && <Piece type={piece.type} color={piece.color} />}
        </div>
    );
};
