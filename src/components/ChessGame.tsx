import { useState } from 'react';
import { type Square as SquareType } from 'chess.js';
import { RotateCcw } from 'lucide-react';
import { useChessGame } from '@/hooks/useChessGame';
import { Board } from './Board';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

export const ChessGame = () => {
    const { game, gameState, makeMove, resetGame, getPossibleMoves } = useChessGame();
    const [selectedSquare, setSelectedSquare] = useState<SquareType | null>(null);
    const [possibleMoves, setPossibleMoves] = useState<SquareType[]>([]);

    const handleSquareClick = (square: SquareType) => {
        // If a square is already selected
        if (selectedSquare) {
            // If clicking the same square, deselect
            if (selectedSquare === square) {
                setSelectedSquare(null);
                setPossibleMoves([]);
                return;
            }

            // Try to move
            if (makeMove(selectedSquare, square)) {
                setSelectedSquare(null);
                setPossibleMoves([]);
                return;
            }
        }

        // Select new piece
        const piece = game.get(square);
        if (piece && piece.color === gameState.turn) {
            setSelectedSquare(square);
            setPossibleMoves(getPossibleMoves(square) as SquareType[]);
        } else {
            setSelectedSquare(null);
            setPossibleMoves([]);
        }
    };

    const getGameStatusMessage = () => {
        if (gameState.isCheckmate) return `Checkmate! ${gameState.turn === 'w' ? 'Black' : 'White'} wins!`;
        if (gameState.isStalemate) return 'Stalemate! Draw.';
        if (gameState.isDraw) return 'Draw!';
        if (gameState.isCheck) return 'Check!';
        return `${gameState.turn === 'w' ? "White's" : "Black's"} Turn`;
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-stone-100 p-4">
            <Card className="w-full max-w-md bg-white shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle className="text-2xl font-bold text-stone-800">Chess</CardTitle>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-full">
                            {getGameStatusMessage()}
                        </span>
                    </div>
                </CardHeader>
                <CardContent className="p-0 sm:p-6">
                    <Board
                        board={gameState.board}
                        selectedSquare={selectedSquare}
                        possibleMoves={possibleMoves}
                        onSquareClick={handleSquareClick}
                        checkSquare={gameState.isCheck ? game.board().flat().find(p => p?.type === 'k' && p.color === gameState.turn)?.square : undefined}
                    />
                </CardContent>
                <div className="p-4 flex justify-center border-t border-stone-100">
                    <Button variant="outline" onClick={resetGame} className="gap-2">
                        <RotateCcw className="w-4 h-4" />
                        New Game
                    </Button>
                </div>
            </Card>

            <Dialog open={gameState.isGameOver} onOpenChange={(open: boolean) => !open && resetGame()}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Game Over</DialogTitle>
                        <DialogDescription>
                            {getGameStatusMessage()}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button onClick={resetGame}>Play Again</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};
