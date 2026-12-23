
import "./Chess.css";
import { useState, useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";

function ChessGame() {
  const [game, setGame] = useState(new Chess());
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  // Check game status
  function checkGameStatus(currentGame) {
    if (currentGame.isGameOver()) {
      setGameOver(true);

      if (currentGame.isCheckmate()) {
        setWinner(
          currentGame.turn() === "w" ? "Black" : "White"
        );
      } else {
        setWinner("Draw");
      }

      return true;
    }

    return false;
  }

  // Computer makes a random move
  function makeRandomMove(currentGame) {
    if (currentGame.isGameOver()) {
      checkGameStatus(currentGame);
      return;
    }

    const possibleMoves = currentGame.moves();

    if (possibleMoves.length === 0) {
      checkGameStatus(currentGame);
      return;
    }

    const randomIndex = Math.floor(
      Math.random() * possibleMoves.length
    );

    const gameCopy = new Chess(currentGame.fen());

    gameCopy.move(possibleMoves[randomIndex]);

    setGame(gameCopy);
    checkGameStatus(gameCopy);
  }

  // Player moves a chess piece
  function onPieceDrop({ sourceSquare, targetSquare }) {
    if (gameOver) return false;

    const gameCopy = new Chess(game.fen());

    try {
      const move = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      });

      if (move === null) return false;

      setGame(gameCopy);

      if (checkGameStatus(gameCopy)) {
        return true;
      }

      // Computer plays after player's move
      setTimeout(() => {
        makeRandomMove(gameCopy);
      }, 300);

      return true;

    } catch (error) {
      console.log("Invalid move:", error);
      return false;
    }
  }

  // Restart game
  function restartGame() {
    setGame(new Chess());
    setGameOver(false);
    setWinner(null);
  }

  // Enter key restarts game
  useEffect(() => {
    function handleKeyPress(event) {
      if (event.key === "Enter") {
        restartGame();
      }
    }

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  // React Chessboard v5 options
  const chessboardOptions = {
    position: game.fen(),
    onPieceDrop,
     boardWidth: 700,
    darkSquareStyle: {
      backgroundColor: "#5f5d5d",
    },
    lightSquareStyle: {
      backgroundColor: "#f7f7f2",
    },
    allowDragging: !gameOver,
  };
  return (
    <div className="chess">

      <div className="header">
        <h1> Play Chess with computer</h1>
      </div>

      <div className="chessboard-container">

        <Chessboard options={chessboardOptions} />
        {gameOver && (
          <div className="game-over">
            <h2>Game Over</h2>
            <p>Winner: {winner}</p>

            <button onClick={restartGame}>
              Restart Game
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default ChessGame;
