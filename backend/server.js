require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const generateCards = require("./services/aiService");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

let generatedCards = [];

io.on("connection", (socket) => {
  console.log("Client Connected");

  socket.on("generate_cards", async (data) => {
    try {
      const { topic, mode } = data;

      generatedCards = await generateCards(topic);

      setTimeout(() => {
        socket.emit(
          "card_generated",
          generatedCards[0]
        );
      }, 1000);

      setTimeout(() => {
        socket.emit(
          "card_generated",
          generatedCards[1]
        );
      }, 3000);

      setTimeout(() => {
        if (mode === "failure") {
          socket.emit("card_error", {
            message:
              "Card 3 generation failed",
          });
        } else {
          socket.emit(
            "card_generated",
            generatedCards[2]
          );

          socket.emit(
            "generation_complete"
          );
        }
      }, 5000);
    } catch (error) {
      console.log(error);

      socket.emit("card_error", {
        message:
          "Failed to generate cards",
      });
    }
  });

 socket.on("retry_card", () => {

  if (!generatedCards || !generatedCards[2]) {

    socket.emit("card_error", {
      message:
        "Cannot retry because Card 3 was not generated."
    });

    return;
  }

  setTimeout(() => {

    socket.emit(
      "card_generated",
      generatedCards[2]
    );

    socket.emit(
      "generation_complete"
    );

  }, 1000);

});

  socket.on("disconnect", () => {
    console.log("Client Disconnected");
  });
});

server.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});