const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav-links a")];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));

const interestsSection = document.querySelector("#interests");
const interestsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    interestsSection.classList.toggle("is-visible", entry.isIntersecting);
  });
}, { threshold: 0.2 });
interestsObserver.observe(interestsSection);

let audioContext;

function getAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!audioContext) audioContext = new AudioContext();
  return audioContext;
}

function playTone(frequency, start, duration, volume, type = "triangle") {
  const context = getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

const guitarCard = document.querySelector(".guitar-card");

function animateGuitar() {
  guitarCard.classList.remove("playing");
  void guitarCard.offsetWidth;
  guitarCard.classList.add("playing");
  window.setTimeout(() => guitarCard.classList.remove("playing"), 900);
}

function playGuitarChord() {
  const context = getAudioContext();
  if (!context) {
    guitarCard.querySelector(".guitar-hint").textContent = "Audio isn't available in this browser.";
    return;
  }
  context.resume();
  const notes = [196, 246.94, 293.66, 392];
  notes.forEach((frequency, index) => {
    playTone(frequency, context.currentTime + index * 0.025, 1.1, 0.07);
  });
  animateGuitar();
}

function playVictorySong() {
  const context = getAudioContext();
  if (!context) return;
  context.resume();
  const melody = [
    [523.25, 0], [659.25, .16], [783.99, .32], [1046.5, .52],
    [783.99, .82], [1046.5, 1.02], [1318.51, 1.25]
  ];
  melody.forEach(([frequency, offset], index) => {
    playTone(frequency, context.currentTime + offset, index === melody.length - 1 ? .75 : .2, .08, "sine");
  });
}

guitarCard.addEventListener("click", playGuitarChord);
guitarCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    playGuitarChord();
  }
});

const secretMessage = document.querySelector("#easter-egg-message");
const secretWord = "SAMUEL";
let secretProgress = 0;
let secretTimeout;

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.key.length !== 1) return;
  const key = event.key.toUpperCase();
  secretProgress = key === secretWord[secretProgress] ? secretProgress + 1 : (key === secretWord[0] ? 1 : 0);
  if (secretProgress !== secretWord.length) return;

  secretProgress = 0;
  secretMessage.textContent = "You found the secret combination!";
  secretMessage.removeAttribute("aria-hidden");
  secretMessage.classList.remove("show");
  void secretMessage.offsetWidth;
  secretMessage.classList.add("show");
  window.clearTimeout(secretTimeout);
  secretTimeout = window.setTimeout(() => {
    secretMessage.classList.remove("show");
    secretMessage.setAttribute("aria-hidden", "true");
  }, 3300);
  animateGuitar();
  playVictorySong();
});

const chessCard = document.querySelector(".chess-card");
const chessModal = document.querySelector("#chess-modal");
const chessBoardElement = document.querySelector("#chess-board");
const chessStatus = document.querySelector("#chess-status");
const chessBadge = document.querySelector("#chess-badge");
const chessClose = document.querySelector(".chess-close");
const chessTimeControl = document.querySelector("#chess-time-control");
const chessEloLevel = document.querySelector("#chess-elo-level");
const chessPlayerColorSelect = document.querySelector("#chess-player-color");
const chessMatchLabel = document.querySelector("#chess-match-label");
const chessOpponentRating = document.querySelector("#chess-opponent-rating");
const chessOpponentColorLabel = document.querySelector("#chess-opponent-color");
const chessPlayerColorLabel = document.querySelector("#chess-player-color-label");
const chessOpponentPiece = document.querySelector("#chess-opponent-piece");
const chessPlayerPiece = document.querySelector("#chess-player-piece");
const playerClockElement = document.querySelector("#player-clock");
const opponentClockElement = document.querySelector("#opponent-clock");
let chessBoard;
let selectedSquare = null;
let selectedMoves = [];
let enPassantSquare = null;
let gameOver = false;
let opponentThinking = false;
let whiteTimeRemaining = 300000;
let blackTimeRemaining = 300000;
let activeClockColor = null;
let currentChessTurn = "white";
let playerColor = "white";
let opponentColor = "black";
let lastClockUpdate = null;
let chessTurnId = 0;

function initialChessBoard() {
  const backRank = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  return [
    backRank.map((type) => ({ type, color: "black", moved: false })),
    Array.from({ length: 8 }, () => ({ type: "P", color: "black", moved: false })),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array.from({ length: 8 }, () => ({ type: "P", color: "white", moved: false })),
    backRank.map((type) => ({ type, color: "white", moved: false }))
  ];
}

function cloneBoard(board) {
  return board.map((row) => row.map((piece) => piece ? { ...piece } : null));
}

function insideBoard(row, col) {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function pieceAt(board, row, col) {
  return insideBoard(row, col) ? board[row][col] : null;
}

function attackedSquaresFrom(board, row, col, piece) {
  const squares = [];
  const add = (targetRow, targetCol) => {
    if (insideBoard(targetRow, targetCol)) squares.push([targetRow, targetCol]);
  };
  const directions = {
    B: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
    R: [[-1, 0], [1, 0], [0, -1], [0, 1]],
    Q: [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]
  };

  if (piece.type === "P") {
    const direction = piece.color === "white" ? -1 : 1;
    add(row + direction, col - 1);
    add(row + direction, col + 1);
  } else if (piece.type === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
      .forEach(([dr, dc]) => add(row + dr, col + dc));
  } else if (piece.type === "K") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr || dc) add(row + dr, col + dc);
      }
    }
  } else if (directions[piece.type]) {
    directions[piece.type].forEach(([dr, dc]) => {
      let nextRow = row + dr;
      let nextCol = col + dc;
      while (insideBoard(nextRow, nextCol)) {
        squares.push([nextRow, nextCol]);
        if (pieceAt(board, nextRow, nextCol)) break;
        nextRow += dr;
        nextCol += dc;
      }
    });
  }
  return squares;
}

function isSquareAttacked(board, row, col, byColor) {
  for (let sourceRow = 0; sourceRow < 8; sourceRow += 1) {
    for (let sourceCol = 0; sourceCol < 8; sourceCol += 1) {
      const piece = board[sourceRow][sourceCol];
      if (piece && piece.color === byColor
        && attackedSquaresFrom(board, sourceRow, sourceCol, piece)
          .some(([targetRow, targetCol]) => targetRow === row && targetCol === col)) return true;
    }
  }
  return false;
}

function kingInCheck(board, color) {
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (piece && piece.color === color && piece.type === "K") {
        return isSquareAttacked(board, row, col, color === "white" ? "black" : "white");
      }
    }
  }
  return true;
}

function pseudoMoves(board, row, col, enPassant) {
  const piece = board[row][col];
  const moves = [];
  const add = (targetRow, targetCol, extras = {}) => {
    if (!insideBoard(targetRow, targetCol)) return;
    const target = board[targetRow][targetCol];
    if (target && (target.color === piece.color || target.type === "K")) return;
    moves.push({ from: [row, col], to: [targetRow, targetCol], ...extras });
  };

  if (piece.type === "P") {
    const direction = piece.color === "white" ? -1 : 1;
    const startRow = piece.color === "white" ? 6 : 1;
    if (!pieceAt(board, row + direction, col)) {
      add(row + direction, col, { promotion: row + direction === 0 || row + direction === 7 });
      if (row === startRow && !pieceAt(board, row + direction * 2, col)) {
        add(row + direction * 2, col, { doublePawn: true });
      }
    }
    [-1, 1].forEach((offset) => {
      const target = pieceAt(board, row + direction, col + offset);
      if (target && target.color !== piece.color && target.type !== "K") {
        add(row + direction, col + offset, { promotion: row + direction === 0 || row + direction === 7 });
      } else if (enPassant && enPassant[0] === row + direction && enPassant[1] === col + offset) {
        moves.push({ from: [row, col], to: [row + direction, col + offset], enPassant: true });
      }
    });
  } else if (piece.type === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
      .forEach(([dr, dc]) => add(row + dr, col + dc));
  } else if (piece.type === "K") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr || dc) add(row + dr, col + dc);
      }
    }
    const homeRow = piece.color === "white" ? 7 : 0;
    const enemy = piece.color === "white" ? "black" : "white";
    if (row === homeRow && col === 4 && !piece.moved && !kingInCheck(board, piece.color)) {
      const kingRook = pieceAt(board, homeRow, 7);
      if (kingRook && kingRook.type === "R" && kingRook.color === piece.color && !kingRook.moved
        && !pieceAt(board, homeRow, 5) && !pieceAt(board, homeRow, 6)
        && !isSquareAttacked(board, homeRow, 5, enemy) && !isSquareAttacked(board, homeRow, 6, enemy)) {
        moves.push({ from: [row, col], to: [homeRow, 6], castle: true });
      }
      const queenRook = pieceAt(board, homeRow, 0);
      if (queenRook && queenRook.type === "R" && queenRook.color === piece.color && !queenRook.moved
        && !pieceAt(board, homeRow, 1) && !pieceAt(board, homeRow, 2) && !pieceAt(board, homeRow, 3)
        && !isSquareAttacked(board, homeRow, 3, enemy) && !isSquareAttacked(board, homeRow, 2, enemy)) {
        moves.push({ from: [row, col], to: [homeRow, 2], castle: true });
      }
    }
  } else {
    const directions = {
      B: [[-1, -1], [-1, 1], [1, -1], [1, 1]],
      R: [[-1, 0], [1, 0], [0, -1], [0, 1]],
      Q: [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]
    };
    directions[piece.type].forEach(([dr, dc]) => {
      let nextRow = row + dr;
      let nextCol = col + dc;
      while (insideBoard(nextRow, nextCol)) {
        const target = board[nextRow][nextCol];
        if (!target) moves.push({ from: [row, col], to: [nextRow, nextCol] });
        else {
          if (target.color !== piece.color && target.type !== "K") {
            moves.push({ from: [row, col], to: [nextRow, nextCol] });
          }
          break;
        }
        nextRow += dr;
        nextCol += dc;
      }
    });
  }
  return moves;
}

function applyChessMove(board, move) {
  const next = cloneBoard(board);
  const [fromRow, fromCol] = move.from;
  const [toRow, toCol] = move.to;
  const piece = next[fromRow][fromCol];
  next[fromRow][fromCol] = null;
  if (move.enPassant) {
    const direction = piece.color === "white" ? -1 : 1;
    next[toRow - direction][toCol] = null;
  }
  if (move.castle) {
    const rookStart = toCol === 6 ? 7 : 0;
    const rookEnd = toCol === 6 ? 5 : 3;
    next[toRow][rookEnd] = { ...next[toRow][rookStart], moved: true };
    next[toRow][rookStart] = null;
  }
  piece.moved = true;
  if (move.promotion) piece.type = "Q";
  next[toRow][toCol] = piece;
  return next;
}

function legalMoves(board, color, enPassant) {
  const legal = [];
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece || piece.color !== color) continue;
      pseudoMoves(board, row, col, enPassant).forEach((move) => {
        if (!kingInCheck(applyChessMove(board, move), color)) legal.push(move);
      });
    }
  }
  return legal;
}

const chessPieceValues = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };

function evaluateChessPosition(board) {
  let score = 0;
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const piece = board[row][col];
      if (!piece) continue;

      const side = piece.color === "black" ? 1 : -1;
      const center = 3.5 - (Math.abs(3.5 - row) + Math.abs(3.5 - col)) / 2;
      let positional = 0;
      if (piece.type === "P") {
        positional = (piece.color === "black" ? row - 1 : 6 - row) * 7 + center * 3;
      } else if (piece.type === "N") {
        positional = center * 12;
      } else if (piece.type === "B") {
        positional = center * 5;
      } else if (piece.type === "R") {
        positional = center * 2;
      }

      score += side * (chessPieceValues[piece.type] + positional);
    }
  }
  return score;
}

function orderChessMoves(board, moves) {
  return moves.slice().sort((first, second) => {
    const moveScore = (move) => {
      const [row, col] = move.to;
      const target = board[row][col];
      const attacker = board[move.from[0]][move.from[1]];
      const capturedValue = move.enPassant ? chessPieceValues.P : target ? chessPieceValues[target.type] : 0;
      const promotionValue = move.promotion ? chessPieceValues.Q - chessPieceValues.P : 0;
      const center = 3.5 - (Math.abs(3.5 - row) + Math.abs(3.5 - col)) / 2;
      return capturedValue * 10 - chessPieceValues[attacker.type] + promotionValue * 10
        + (move.castle ? 30 : 0) + center;
    };
    return moveScore(second) - moveScore(first);
  });
}

function nextEnPassantSquare(board, move) {
  const piece = board[move.from[0]][move.from[1]];
  return piece.type === "P" && Math.abs(move.to[0] - move.from[0]) === 2
    ? [(move.to[0] + move.from[0]) / 2, move.from[1]]
    : null;
}

function searchChessPosition(board, sideToMove, enPassant, depth, alpha, beta, ply, searchState) {
  if (searchState.stopped) return evaluateChessPosition(board);
  searchState.nodes += 1;
  if (searchState.nodes % 64 === 0 && Date.now() >= searchState.deadline) {
    searchState.stopped = true;
    return evaluateChessPosition(board);
  }

  const moves = legalMoves(board, sideToMove, enPassant);
  if (!moves.length) {
    if (!kingInCheck(board, sideToMove)) return 0;
    return sideToMove === "black" ? -100000 + ply : 100000 - ply;
  }
  if (depth === 0) return evaluateChessPosition(board);

  const orderedMoves = orderChessMoves(board, moves);
  if (sideToMove === "black") {
    let bestScore = -Infinity;
    for (const move of orderedMoves) {
      const score = searchChessPosition(
        applyChessMove(board, move),
        "white",
        nextEnPassantSquare(board, move),
        depth - 1,
        alpha,
        beta,
        ply + 1,
        searchState
      );
      if (searchState.stopped) break;
      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);
      if (alpha >= beta) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (const move of orderedMoves) {
    const score = searchChessPosition(
      applyChessMove(board, move),
      "black",
      nextEnPassantSquare(board, move),
      depth - 1,
      alpha,
      beta,
      ply + 1,
      searchState
    );
    if (searchState.stopped) break;
    bestScore = Math.min(bestScore, score);
    beta = Math.min(beta, bestScore);
    if (alpha >= beta) break;
  }
  return bestScore;
}

function chooseSamuelMove(moves) {
  const searchSettings = {
    500: { depth: 0, thinkTime: 100 },
    1000: { depth: 2, thinkTime: 350 },
    1500: { depth: 3, thinkTime: 600 },
    2800: { depth: 4, thinkTime: 900 }
  }[chessEloLevel.value] || { depth: 2, thinkTime: 350 };
  const searchState = {
    nodes: 0,
    deadline: Date.now() + searchSettings.thinkTime,
    stopped: false
  };
  const orderedMoves = orderChessMoves(chessBoard, moves);
  let bestMove = orderedMoves[0];

  for (let depth = 0; depth <= searchSettings.depth; depth += 1) {
    let iterationBestMove = bestMove;
    let iterationBestScore = opponentColor === "black" ? -Infinity : Infinity;
    let alpha = -Infinity;
    let beta = Infinity;

    for (const move of orderedMoves) {
      if (Date.now() >= searchState.deadline) {
        searchState.stopped = true;
        break;
      }
      const score = searchChessPosition(
        applyChessMove(chessBoard, move),
        playerColor,
        nextEnPassantSquare(chessBoard, move),
        depth,
        alpha,
        beta,
        1,
        searchState
      );
      if (searchState.stopped) break;
      const betterScore = opponentColor === "black"
        ? score > iterationBestScore
        : score < iterationBestScore;
      if (betterScore) {
        iterationBestScore = score;
        iterationBestMove = move;
      }
      if (opponentColor === "black") {
        alpha = Math.max(alpha, iterationBestScore);
      } else {
        beta = Math.min(beta, iterationBestScore);
      }
    }

    if (searchState.stopped) break;
    bestMove = iterationBestMove;
  }
  return bestMove;
}

function chessSymbol(piece) {
  const symbols = {
    white: { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙" },
    black: { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" }
  };
  return symbols[piece.color][piece.type];
}

function renderChessBoard() {
  chessBoardElement.replaceChildren();
  const destinations = selectedMoves.map((move) => `${move.to[0]},${move.to[1]}`);
  const rows = Array.from({ length: 8 }, (_, index) => playerColor === "white" ? index : 7 - index);
  const columns = Array.from({ length: 8 }, (_, index) => playerColor === "white" ? index : 7 - index);
  for (const row of rows) {
    for (const col of columns) {
      const square = document.createElement("button");
      const piece = chessBoard[row][col];
      const key = `${row},${col}`;
      square.type = "button";
      square.className = `chess-square ${(row + col) % 2 ? "dark" : "light"}`;
      if (selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col) {
        square.classList.add("selected");
      }
      if (destinations.includes(key)) square.classList.add("valid");
      square.textContent = piece ? chessSymbol(piece) : "";
      square.setAttribute("aria-label", `${String.fromCharCode(97 + col)}${8 - row}${piece ? ` ${piece.color} ${piece.type}` : ""}`);
      square.addEventListener("click", () => handleChessSquare(row, col));
      chessBoardElement.append(square);
    }
  }
}

function setChessStatus(message) {
  chessStatus.textContent = message;
}

function endChessGame(winner, message) {
  gameOver = true;
  opponentThinking = false;
  activeClockColor = null;
  lastClockUpdate = null;
  setChessStatus(message);
  if (winner === playerColor) chessBadge.hidden = false;
}

function formatChessClock(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function updateChessClocks() {
  const now = Date.now();
  if (activeClockColor && lastClockUpdate !== null && !gameOver) {
    const elapsed = now - lastClockUpdate;
    if (activeClockColor === "white") {
      whiteTimeRemaining = Math.max(0, whiteTimeRemaining - elapsed);
    } else {
      blackTimeRemaining = Math.max(0, blackTimeRemaining - elapsed);
    }
    lastClockUpdate = now;

    if (whiteTimeRemaining === 0) {
      const winner = "black";
      endChessGame(winner, winner === playerColor ? "Time out — you win!" : "Time out — Samuel wins.");
    } else if (blackTimeRemaining === 0) {
      const winner = "white";
      endChessGame(winner, winner === playerColor ? "Time out — you win!" : "Time out — Samuel wins.");
    }
  }
  playerClockElement.textContent = formatChessClock(playerColor === "white" ? whiteTimeRemaining : blackTimeRemaining);
  opponentClockElement.textContent = formatChessClock(opponentColor === "white" ? whiteTimeRemaining : blackTimeRemaining);
}

function startChessClock(color) {
  currentChessTurn = color;
  if (chessModal.classList.contains("open") && !gameOver) {
    activeClockColor = color;
    lastClockUpdate = Date.now();
  } else {
    activeClockColor = null;
    lastClockUpdate = null;
  }
}

function updateChessMatchLabels() {
  const minutes = Number(chessTimeControl.value);
  const rating = Number(chessEloLevel.value);
  const capitalize = (color) => color[0].toUpperCase() + color.slice(1);
  chessMatchLabel.textContent = `${minutes}-minute match · ${rating} Elo`;
  chessOpponentRating.textContent = `${rating} Elo`;
  chessOpponentColorLabel.textContent = capitalize(opponentColor);
  chessPlayerColorLabel.textContent = capitalize(playerColor);
  chessOpponentPiece.textContent = chessSymbol({ type: "K", color: opponentColor });
  chessPlayerPiece.textContent = chessSymbol({ type: "K", color: playerColor });
  chessPlayerPiece.classList.toggle("player-piece-white", playerColor === "white");
  chessOpponentPiece.classList.toggle("player-piece-white", opponentColor === "white");
  playerClockElement.setAttribute("aria-label", `Your ${playerColor} clock`);
  opponentClockElement.setAttribute("aria-label", `Samuel's ${opponentColor} clock`);
}

function assessPosition(sideToMove) {
  const moves = legalMoves(chessBoard, sideToMove, enPassantSquare);
  if (moves.length) {
    return { moves, checked: kingInCheck(chessBoard, sideToMove) };
  }
  if (kingInCheck(chessBoard, sideToMove)) {
    const winner = sideToMove === "white" ? "black" : "white";
    const playerWon = winner === playerColor;
    endChessGame(winner, playerWon ? "Checkmate! You beat Samuel!" : "Checkmate — Samuel wins this one.");
  } else {
    endChessGame(null, "Stalemate — it's a draw. Start a new game and go again!");
  }
  return { moves: [], checked: false };
}

function makeChessMove(move) {
  const movedPiece = chessBoard[move.from[0]][move.from[1]];
  const nextEnPassant = movedPiece.type === "P" && Math.abs(move.to[0] - move.from[0]) === 2
    ? [(move.to[0] + move.from[0]) / 2, move.from[1]]
    : null;
  chessBoard = applyChessMove(chessBoard, move);
  enPassantSquare = nextEnPassant;
  selectedSquare = null;
  selectedMoves = [];
  renderChessBoard();
}

function playerTurnMessage(checked) {
  const color = playerColor[0].toUpperCase() + playerColor.slice(1);
  return checked ? `Check! Your turn — you are ${color}` : `Your turn — you are ${color}`;
}

function playSamuelTurn() {
  const botPosition = assessPosition(opponentColor);
  if (gameOver) return;
  opponentThinking = true;
  startChessClock(opponentColor);
  setChessStatus("Samuel is thinking…");
  renderChessBoard();
  const turnId = chessTurnId;
  window.setTimeout(() => {
    if (turnId !== chessTurnId || gameOver) return;
    const reply = chooseSamuelMove(botPosition.moves);
    updateChessClocks();
    if (gameOver) return;
    makeChessMove(reply);
    opponentThinking = false;
    const playerPosition = assessPosition(playerColor);
    if (!gameOver) {
      setChessStatus(playerTurnMessage(playerPosition.checked));
      startChessClock(playerColor);
    }
    renderChessBoard();
  }, 350);
}

function handleChessSquare(row, col) {
  if (gameOver || opponentThinking) return;
  const piece = chessBoard[row][col];
  if (selectedSquare) {
    const move = selectedMoves.find((candidate) => candidate.to[0] === row && candidate.to[1] === col);
    if (move) {
      updateChessClocks();
      if (gameOver) return;
      makeChessMove(move);
      playSamuelTurn();
      return;
    }
  }
  if (piece && piece.color === playerColor) {
    selectedSquare = [row, col];
    selectedMoves = legalMoves(chessBoard, playerColor, enPassantSquare)
      .filter((move) => move.from[0] === row && move.from[1] === col);
  } else {
    selectedSquare = null;
    selectedMoves = [];
  }
  renderChessBoard();
}

function resetChessGame() {
  chessTurnId += 1;
  chessBoard = initialChessBoard();
  selectedSquare = null;
  selectedMoves = [];
  enPassantSquare = null;
  gameOver = false;
  opponentThinking = false;
  activeClockColor = null;
  lastClockUpdate = null;
  playerColor = chessPlayerColorSelect.value;
  opponentColor = playerColor === "white" ? "black" : "white";
  currentChessTurn = "white";
  const initialTime = Number(chessTimeControl.value) * 60000;
  whiteTimeRemaining = initialTime;
  blackTimeRemaining = initialTime;
  chessBadge.hidden = true;
  updateChessMatchLabels();
  updateChessClocks();
  renderChessBoard();
  if (playerColor === "white") {
    setChessStatus("Your turn — you are White");
    startChessClock("white");
  } else {
    setChessStatus("Samuel is thinking…");
    playSamuelTurn();
  }
}

function openChessGame() {
  chessModal.classList.add("open");
  chessModal.setAttribute("aria-hidden", "false");
  if (!gameOver && activeClockColor === null) startChessClock(currentChessTurn);
  chessClose.focus();
}

function closeChessGame() {
  updateChessClocks();
  activeClockColor = null;
  lastClockUpdate = null;
  chessModal.classList.remove("open");
  chessModal.setAttribute("aria-hidden", "true");
  chessCard.focus();
}

chessCard.addEventListener("click", openChessGame);
chessCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openChessGame();
  }
});
chessClose.addEventListener("click", closeChessGame);
document.querySelector(".chess-reset").addEventListener("click", resetChessGame);
chessTimeControl.addEventListener("change", resetChessGame);
chessPlayerColorSelect.addEventListener("change", resetChessGame);
chessEloLevel.addEventListener("change", resetChessGame);
window.setInterval(updateChessClocks, 250);
chessModal.addEventListener("click", (event) => {
  if (event.target === chessModal) closeChessGame();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chessModal.classList.contains("open")) closeChessGame();
});
resetChessGame();

const quizForm = document.querySelector("#samuel-quiz");
const quizSection = document.querySelector("#quiz");
const quizResult = document.querySelector("#quiz-result");
const quizScore = document.querySelector(".quiz-score");
const quizBadge = document.querySelector("#quiz-badge");
const quizRetry = document.querySelector(".quiz-retry");
const niceTryMessage = document.querySelector("#nice-try");
const correctAnswers = {
  q1: "countries",
  q2: "tokyo",
  q3: "fujiyama",
  q4: "harry-potter",
  q5: "medusa-joker",
  q6: "samuel",
  q7: "chess-badge",
  q8: "minecraft",
  q9: "rollercoasters-travel"
};
let quizActive = false;
let quizFinished = false;
let touchStartY = 0;
let niceTryTimer;

Object.keys(correctAnswers).forEach((name) => {
  quizForm.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
    input.required = true;
  });
});

function showNiceTry() {
  quizSection.classList.remove("pull-back", "show-nice-try");
  void quizSection.offsetWidth;
  quizSection.classList.add("pull-back", "show-nice-try");
  niceTryMessage.removeAttribute("aria-hidden");
  window.clearTimeout(niceTryTimer);
  niceTryTimer = window.setTimeout(() => {
    quizSection.classList.remove("pull-back", "show-nice-try");
    niceTryMessage.setAttribute("aria-hidden", "true");
  }, 1000);
  niceTryMessage.textContent = "Nice Try!";
}

quizForm.addEventListener("change", () => {
  if (!quizFinished) {
    quizActive = true;
  }
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  const score = Object.entries(correctAnswers)
    .filter(([name, answer]) => answers.get(name) === answer).length;
  quizFinished = true;
  quizActive = false;
  quizForm.hidden = true;
  quizResult.hidden = false;
  quizBadge.hidden = true;
  quizBadge.replaceChildren();
  quizScore.textContent = `You scored ${score} out of ${Object.keys(correctAnswers).length}.`;

  if (score === Object.keys(correctAnswers).length || score === 0) {
    const title = score === 0 ? "Secret Zero-Hero" : "Samuel Superfan";
    const badge = document.createElement("div");
    badge.innerHTML = `<span aria-hidden="true">${score === 0 ? "🕵️" : "🏆"}</span><div><small>Achievement unlocked</small><strong>${title}</strong></div>`;
    quizBadge.append(badge);
    quizBadge.hidden = false;
  }
  quizResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

quizRetry.addEventListener("click", () => {
  quizForm.reset();
  quizForm.hidden = false;
  quizResult.hidden = true;
  quizBadge.hidden = true;
  quizFinished = false;
  quizActive = false;
});

window.addEventListener("wheel", (event) => {
  if (!quizActive || quizFinished || event.deltaY >= 0) return;
  event.preventDefault();
  showNiceTry();
}, { passive: false });

window.addEventListener("touchstart", (event) => {
  if (event.touches.length) touchStartY = event.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchmove", (event) => {
  if (!quizActive || quizFinished || !event.touches.length) return;
  const movingDown = event.touches[0].clientY - touchStartY > 8;
  if (movingDown) {
    event.preventDefault();
    showNiceTry();
  }
}, { passive: false });

document.addEventListener("keydown", (event) => {
  if (!quizActive || quizFinished || event.target.matches("input") || !["ArrowUp", "PageUp", "Home"].includes(event.key)) return;
  event.preventDefault();
  showNiceTry();
});
