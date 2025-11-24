import { type Square as SquareType } from 'chess.js';
import { Square } from './Square';

interface BoardProps {
    board: ({ square: SquareType; type: string; color: string } | null)[][];
    selectedSquare: SquareType | null;
    possibleMoves: SquareType[];
    lastMove?: { from: SquareType; to: SquareType };
    checkSquare?: SquareType;
    onSquareClick: (square: SquareType) => void;
}

export const Board = ({
    board,
    selectedSquare,
    possibleMoves,
    lastMove,
    checkSquare,
    onSquareClick,
}: BoardProps) => {
    return (
        <div className="grid grid-cols-8 grid-rows-8 w-full aspect-square border-4 border-stone-700 rounded-sm shadow-xl overflow-hidden">
            {board.map((row, rowIndex) =>
                row.map((piece, colIndex) => {
                    const square = piece?.square || (String.fromCharCode(97 + colIndex) + (8 - rowIndex)) as SquareType;
                    const isLight = (rowIndex + colIndex) % 2 === 0;

                    return (
                        <Square
                            key={square}
                            square={square}
                            piece={piece}
                            isLight={isLight}
                            isSelected={selectedSquare === square}
                            isPossibleMove={possibleMoves.includes(square)}
                            isLastMove={lastMove?.from === square || lastMove?.to === square}
                            isCheck={checkSquare === square}
                            onClick={() => onSquareClick(square)}
                        />
                    );
                })
            )}
        </div>
    );
};
