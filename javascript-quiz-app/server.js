const express = require("express");
const fs = require("fs");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const PUBLIC_URL = process.env.PUBLIC_URL || "";

const fallbackQuestionBank = [
  {
    question: "Quel sport se joue avec un ballon ovale ?",
    choices: ["Football", "Rugby", "Basket-ball", "Handball"],
    answer: 1,
    explanation: "Le rugby se joue avec un ballon ovale et se distingue par ses mêlées et ses essais.",
  },
  {
    question: "Combien de joueurs sur le terrain dans une équipe de basket-ball ?",
    choices: ["5", "7", "9", "11"],
    answer: 0,
    explanation: "Une équipe de basket-ball est composée de 5 joueurs sur le terrain.",
  },
  {
    question: "Quel est le nom de la célèbre course cycliste française ?",
    choices: ["Tour d'Italie", "Tour de France", "Vuelta", "Paris-Roubaix"],
    answer: 1,
    explanation: "Le Tour de France est la course cycliste la plus célèbre qui se déroule chaque année en France.",
  },
  {
    question: "Quel sport utilise une raquette et un volant ?",
    choices: ["Tennis", "Squash", "Badminton", "Ping-pong"],
    answer: 2,
    explanation: "Le badminton se joue avec une raquette et un volant appelé shuttlecock.",
  },
  {
    question: "Quelle équipe nationale a remporté la Coupe du Monde de football en 2018 ?",
    choices: ["France", "Brésil", "Allemagne", "Argentine"],
    answer: 0,
    explanation: "La France a remporté la Coupe du Monde de football en 2018 en Russie.",
  },
  {
    question: "Dans quel sport trouve-t-on des paniers ?",
    choices: ["Handball", "Baseball", "Basket-ball", "Volleyball"],
    answer: 2,
    explanation: "Le basket-ball utilise deux paniers placés à chaque extrémité du terrain.",
  },
  {
    question: "Quel pays est vainqueur du Tour de France 2023 ?",
    choices: ["Danemark", "Slovénie", "France", "Autriche"],
    answer: 1,
    explanation: "Tadej Pogačar, cycliste slovène, a gagné le Tour de France 2023.",
  },
  {
    question: "Combien de sets maximum dans un match de tennis masculin en Grand Chelem ?",
    choices: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Les matchs masculins de Grand Chelem se jouent au meilleur des 5 sets.",
  },
  {
    question: "Quel est l'objectif principal du gardien de but au football ?",
    choices: ["Marquer des buts", "Arrêter les tirs", "Faire des passes longues", "Donner des cartons"],
    answer: 1,
    explanation: "Le gardien de but doit arrêter les tirs adverses et protéger le but.",
  },
  {
    question: "Quel sport utilise des skates et des figures ?",
    choices: ["Roller", "Skateboard", "Ski", "Snowboard"],
    answer: 1,
    explanation: "Le skateboard est un sport de planche où l'on réalise des figures sur des rampes ou en rue.",
  },
];

function loadQuestionBank() {
  try {
    const scriptPath = path.join(__dirname, "script.js");
    const scriptContent = fs.readFileSync(scriptPath, "utf8");
    const quizStart = scriptContent.indexOf("const quiz = [");
    const quizEnd = scriptContent.indexOf("];\nconst categories", quizStart);

    if (quizStart === -1 || quizEnd === -1) {
      return fallbackQuestionBank;
    }

    const quizLiteral = scriptContent.slice(quizStart + "const quiz = ".length, quizEnd + 1);
    const parsedQuiz = Function(`"use strict"; return (${quizLiteral});`)();
    return Array.isArray(parsedQuiz) && parsedQuiz.length > 0 ? parsedQuiz : fallbackQuestionBank;
  } catch (error) {
    console.warn("Impossible de charger la grande banque de questions, utilisation de la banque de secours.", error);
    return fallbackQuestionBank;
  }
}

const questionBank = loadQuestionBank();

const rooms = {};

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function generateRoomCode() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let code;
  do {
    code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
  } while (rooms[code]);
  return code;
}

function getScoreboardText(room) {
  return room.players.map((player) => `${player.name} : ${player.score}`).join(" | ");
}

function getRanking(room) {
  return [...room.players]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .map((player, index) => ({
      rank: index + 1,
      name: player.name,
      score: player.score,
    }));
}

function clampQuestionCount(value, max) {
  const parsed = parseInt(value, 10);
  if (Number.isNaN(parsed)) return Math.min(6, max);
  return Math.min(Math.max(parsed, 1), max);
}

function getQuestionCategory(question) {
  if (question.category) return question.category;
  const text = `${question.question} ${question.choices.join(" ")}`.toLowerCase();
  if (text.includes("rugby") || text.includes("ballon ovale")) return "Rugby";
  if (text.includes("basket") || text.includes("paniers")) return "Basket-ball";
  if (text.includes("cycl") || text.includes("tour de france")) return "Cyclisme";
  if (text.includes("tennis") || text.includes("raquette") || text.includes("badminton")) return "Sport de Raquette";
  if (text.includes("football") || text.includes("coupe du monde") || text.includes("gardien")) return "Football";
  return "Tous les sports";
}

function normalizeSettings(settings = {}) {
  const category = settings.category || "Tous les sports";
  const availableQuestions =
    category === "Tous les sports"
      ? questionBank
      : questionBank.filter((question) => getQuestionCategory(question) === category);
  const questionCount = clampQuestionCount(settings.questionCount, availableQuestions.length || questionBank.length);

  return {
    category,
    questionCount,
  };
}

function selectQuestions(settings) {
  const source =
    settings.category === "Tous les sports"
      ? questionBank
      : questionBank.filter((question) => getQuestionCategory(question) === settings.category);
  const availableQuestions = source.length > 0 ? source : questionBank;
  return shuffle(availableQuestions).slice(0, Math.min(settings.questionCount, availableQuestions.length));
}

function buildQuestionResult(room) {
  const question = room.questions[room.currentQuestionIndex];
  return {
    questionNumber: room.currentQuestionIndex + 1,
    totalQuestions: room.questions.length,
    question: question.question,
    choices: question.choices,
    correctAnswer: question.answer,
    correctChoice: question.choices[question.answer],
    explanation: question.explanation || "",
    answers: room.players.map((player) => {
      const answer = room.answers[player.id];
      const answerIndex = answer ? answer.answerIndex : null;
      return {
        name: player.name,
        answerIndex,
        answerText: answerIndex == null ? "Pas de reponse" : question.choices[answerIndex],
        isCorrect: Boolean(answer && answer.isCorrect),
      };
    }),
    scoreboardText: getScoreboardText(room),
    ranking: getRanking(room),
  };
}

function sendRoomUpdate(room) {
  io.to(room.code).emit("roomUpdate", {
    roomCode: room.code,
    hostId: room.host,
    settings: room.settings,
    players: room.players.map((player) => ({
      ...player,
      isHost: player.id === room.host,
    })),
  });
}

function sendQuestion(room) {
  const currentQuestion = room.questions[room.currentQuestionIndex];
  room.answers = {};
  room.revealedQuestionIndex = null;
  room.answerTimeout = setTimeout(() => advanceRoomQuestion(room.code), 20000);

  io.to(room.code).emit("question", {
    roomCode: room.code,
    currentIndex: room.currentQuestionIndex,
    totalQuestions: room.questions.length,
    question: {
      question: currentQuestion.question,
      choices: currentQuestion.choices,
      difficulty: currentQuestion.difficulty,
    },
    scoreboardText: getScoreboardText(room),
    ranking: getRanking(room),
  });
}

function revealRoomQuestion(room) {
  if (!room || room.revealedQuestionIndex === room.currentQuestionIndex) return;
  if (room.answerTimeout) {
    clearTimeout(room.answerTimeout);
    room.answerTimeout = null;
  }

  room.revealedQuestionIndex = room.currentQuestionIndex;
  const result = buildQuestionResult(room);
  room.history.push(result);
  io.to(room.code).emit("questionResults", result);
  room.resultsTimeout = setTimeout(() => advanceRoomQuestion(room.code), 7000);
}

function sendRankingUpdate(room, title = "Classement actuel") {
  io.to(room.code).emit("rankingUpdate", {
    title,
    ranking: getRanking(room),
    scoreboardText: getScoreboardText(room),
  });
}

function advanceRoomQuestion(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  if (room.answerTimeout) {
    clearTimeout(room.answerTimeout);
    room.answerTimeout = null;
  }
  if (room.resultsTimeout) {
    clearTimeout(room.resultsTimeout);
    room.resultsTimeout = null;
  }

  if (room.revealedQuestionIndex !== room.currentQuestionIndex) {
    revealRoomQuestion(room);
    return;
  }

  if (room.currentQuestionIndex + 1 >= room.questions.length) {
    io.to(room.code).emit("gameOver", {
      scoreboardText: getScoreboardText(room),
      ranking: getRanking(room),
      summary: room.history,
    });
    delete rooms[room.code];
    return;
  }

  room.currentQuestionIndex += 1;
  sendQuestion(room);
}

app.get("/config.js", (req, res) => {
  res
    .type("application/javascript")
    .send(`window.QUIZ_PUBLIC_URL = ${JSON.stringify(PUBLIC_URL)};`);
});

app.use(express.static(path.join(__dirname)));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
  socket.on("createRoom", ({ playerName, settings }) => {
    const roomCode = generateRoomCode();
    const normalizedSettings = normalizeSettings(settings);
    const room = {
      code: roomCode,
      host: socket.id,
      players: [{ id: socket.id, name: playerName, score: 0 }],
      settings: normalizedSettings,
      questions: selectQuestions(normalizedSettings),
      currentQuestionIndex: 0,
      answers: {},
      history: [],
      started: false,
      answerTimeout: null,
      resultsTimeout: null,
      revealedQuestionIndex: null,
    };

    rooms[roomCode] = room;
    socket.join(roomCode);
    sendRoomUpdate(room);
  });

  socket.on("joinRoom", ({ roomCode, playerName }) => {
    const room = rooms[roomCode];
    if (!room) {
      socket.emit("errorMessage", "Salle introuvable ou expirée.");
      return;
    }
    if (room.started) {
      socket.emit("errorMessage", "La partie a déjà commencé.");
      return;
    }

    room.players.push({ id: socket.id, name: playerName, score: 0 });
    socket.join(roomCode);
    sendRoomUpdate(room);
  });

  socket.on("startGame", ({ roomCode, settings }) => {
    const room = rooms[roomCode];
    if (!room) {
      socket.emit("errorMessage", "Salle introuvable.");
      return;
    }
    if (room.host !== socket.id) {
      socket.emit("errorMessage", "Seul l'hôte peut lancer la partie.");
      return;
    }
    if (room.started) {
      socket.emit("errorMessage", "La partie a déjà commencé.");
      return;
    }

    room.settings = normalizeSettings(settings);
    room.questions = selectQuestions(room.settings);
    room.players.forEach((player) => {
      player.score = 0;
    });
    room.currentQuestionIndex = 0;
    room.history = [];
    room.started = true;
    io.to(roomCode).emit("gameStarted");
    sendQuestion(room);
  });

  socket.on("submitAnswer", ({ roomCode, answerIndex }) => {
    const room = rooms[roomCode];
    if (!room || !room.started) {
      socket.emit("errorMessage", "Partie introuvable ou non démarrée.");
      return;
    }
    if (room.answers[socket.id] != null) {
      socket.emit("errorMessage", "Réponse déjà envoyée.");
      return;
    }

    const question = room.questions[room.currentQuestionIndex];
    const isCorrect = answerIndex === question.answer;
    const player = room.players.find((p) => p.id === socket.id);
    if (player && isCorrect) {
      player.score += 1;
    }
    room.answers[socket.id] = { answerIndex, isCorrect };
    const answeredCount = Object.keys(room.answers).length;
    const remainingCount = Math.max(room.players.length - answeredCount, 0);

    socket.emit("answerResult", {
      answerIndex,
      correctAnswer: question.answer,
      isCorrect,
      explanation: question.explanation,
      scoreboardText: getScoreboardText(room),
      ranking: getRanking(room),
      message: isCorrect
        ? "Bonne réponse ! En attente des autres joueurs..."
        : "Mauvaise réponse, mais la partie continue. En attente des autres joueurs...",
    });

    sendRoomUpdate(room);
    sendRankingUpdate(
      room,
      remainingCount === 0 ? "Classement après les réponses" : `Classement actuel (${remainingCount} à répondre)`
    );

    if (Object.keys(room.answers).length >= room.players.length) {
      revealRoomQuestion(room);
    }
  });

  socket.on("disconnect", () => {
    Object.values(rooms).forEach((room) => {
      const index = room.players.findIndex((player) => player.id === socket.id);
      if (index !== -1) {
        room.players.splice(index, 1);
        socket.leave(room.code);
        if (room.players.length === 0) {
          if (room.answerTimeout) {
            clearTimeout(room.answerTimeout);
          }
          if (room.resultsTimeout) {
            clearTimeout(room.resultsTimeout);
          }
          delete rooms[room.code];
        } else {
          if (room.host === socket.id) {
            room.host = room.players[0].id;
          }
          sendRoomUpdate(room);
          if (
            room.started &&
            room.revealedQuestionIndex !== room.currentQuestionIndex &&
            Object.keys(room.answers).length >= room.players.length
          ) {
            revealRoomQuestion(room);
          }
        }
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Serveur multijoueur démarré sur http://localhost:${PORT}`);
});
