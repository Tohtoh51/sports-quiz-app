const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const PUBLIC_URL = process.env.PUBLIC_URL || "";

const questionBank = [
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

function sendRoomUpdate(room) {
  io.to(room.code).emit("roomUpdate", {
    roomCode: room.code,
    players: room.players,
  });
}

function sendQuestion(room) {
  const currentQuestion = room.questions[room.currentQuestionIndex];
  room.answers = {};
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
  });
}

function advanceRoomQuestion(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  if (room.answerTimeout) {
    clearTimeout(room.answerTimeout);
    room.answerTimeout = null;
  }

  if (room.currentQuestionIndex + 1 >= room.questions.length) {
    io.to(room.code).emit("gameOver", {
      scoreboardText: getScoreboardText(room),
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
  socket.on("createRoom", ({ playerName }) => {
    const roomCode = generateRoomCode();
    const room = {
      code: roomCode,
      host: socket.id,
      players: [{ id: socket.id, name: playerName, score: 0 }],
      questions: shuffle(questionBank).slice(0, 6),
      currentQuestionIndex: 0,
      answers: {},
      started: false,
      answerTimeout: null,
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

  socket.on("startGame", ({ roomCode }) => {
    const room = rooms[roomCode];
    if (!room) {
      socket.emit("errorMessage", "Salle introuvable.");
      return;
    }
    if (room.started) {
      socket.emit("errorMessage", "La partie a déjà commencé.");
      return;
    }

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

    socket.emit("answerResult", {
      answerIndex,
      correctAnswer: question.answer,
      isCorrect,
      explanation: question.explanation,
      scoreboardText: getScoreboardText(room),
      message: isCorrect ? "Bonne réponse !" : "Mauvaise réponse...",
    });

    sendRoomUpdate(room);

    if (Object.keys(room.answers).length >= room.players.length) {
      setTimeout(() => advanceRoomQuestion(roomCode), 1500);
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
          delete rooms[room.code];
        } else {
          sendRoomUpdate(room);
        }
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Serveur multijoueur démarré sur http://localhost:${PORT}`);
});
