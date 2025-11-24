import { useState, useCallback } from 'react';
import { Chess, type Square } from 'chess.js';

export interface GameState {
    board: ({ square: Square; type: string; color: string } | null)[][];
    turn: 'w' | 'b';
    isCheck: boolean;
    isCheckmate: boolean;
    isStalemate: boolean;
    isDraw: boolean;
    isGameOver: boolean;
    history: string[];
}

export const useChessGame = () => {
    const [game, setGame] = useState(new Chess());
    const [gameState, setGameState] = useState<GameState>({
        board: game.board(),
        turn: game.turn(),
        isCheck: game.inCheck(),
        isCheckmate: game.isCheckmate(),
        isStalemate: game.isStalemate(),
        isDraw: game.isDraw(),
        isGameOver: game.isGameOver(),
        history: game.history(),
    });

    const updateGameState = useCallback(() => {
        setGameState({
            board: game.board(),
            turn: game.turn(),
            isCheck: game.inCheck(),
            isCheckmate: game.isCheckmate(),
            isStalemate: game.isStalemate(),
            isDraw: game.isDraw(),
            isGameOver: game.isGameOver(),
            history: game.history(),
        });
    }, [game]);

    const makeMove = useCallback((from: Square, to: Square) => {
        try {
            const move = game.move({ from, to, promotion: 'q' }); // Auto-promote to Queen
            if (move) {
                updateGameState();
                return true;
            }
        } catch (e) {
            return false;
        }
        return false;
    }, [game, updateGameState]);

    const resetGame = useCallback(() => {
        const newGame = new Chess();
        setGame(newGame);
        setGameState({
            board: newGame.board(),
            turn: newGame.turn(),
            isCheck: newGame.inCheck(),
            isCheckmate: newGame.isCheckmate(),
            isStalemate: newGame.isStalemate(),
            isDraw: newGame.isDraw(),
            isGameOver: newGame.isGameOver(),
            history: newGame.history(),
        });
    }, []);

    const getPossibleMoves = useCallback((square: Square) => {
        return game.moves({ square, verbose: true }).map((move) => move.to);
    }, [game]);

    return {
        game,
        gameState,
        makeMove,
        resetGame,
        getPossibleMoves,
    };
};
