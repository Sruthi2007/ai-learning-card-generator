import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [topic, setTopic] = useState("");

  const [cards, setCards] = useState([]);

  const [mode, setMode] =
    useState("success");

  const [error, setError] =
    useState("");

  const [completed, setCompleted] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    socket.on("card_generated", (card) => {
      setCards((prev) => [
        ...prev,
        card,
      ]);
    });

    socket.on("card_error", (data) => {
      setLoading(false);
      setError(data.message);
    });

    socket.on(
      "generation_complete",
      () => {
        setLoading(false);
        setCompleted(true);
      }
    );

    return () => {
      socket.off("card_generated");
      socket.off("card_error");
      socket.off(
        "generation_complete"
      );
    };
  }, []);

  const generateCards = () => {
    if (!topic.trim()) {
      alert("Please enter a topic");
      return;
    }

    setCards([]);
    setError("");
    setCompleted(false);
    setLoading(true);

    socket.emit("generate_cards", {
      topic,
      mode,
    });
  };

  const retryCard = () => {
    setError("");
    setLoading(true);

    socket.emit("retry_card");
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "20px",
      }}
    >
      <h1>
        AI Learning Card Generator
      </h1>

      <input
        type="text"
        placeholder="Enter Topic"
        value={topic}
        onChange={(e) =>
          setTopic(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <label>
          <input
            type="radio"
            value="success"
            checked={
              mode === "success"
            }
            onChange={(e) =>
              setMode(
                e.target.value
              )
            }
          />
          Success Mode
        </label>

        <br />

        <label>
          <input
            type="radio"
            value="failure"
            checked={
              mode === "failure"
            }
            onChange={(e) =>
              setMode(
                e.target.value
              )
            }
          />
          Failure Mode
        </label>
      </div>

      <button
        onClick={generateCards}
      >
        Generate Cards
      </button>

      {loading && (
        <h3>
          Generating cards...
        </h3>
      )}

      <div
        style={{
          marginTop: "20px",
        }}
      >
        {cards
  .filter((card) => card)
  .map((card, index) => (
            <div
              key={index}
              style={{
                border:
                  "1px solid #ddd",
                borderRadius:
                  "10px",
                padding: "15px",
                marginBottom:
                  "15px",
                boxShadow:
                  "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <h2>
                {card.title}
              </h2>

              <p>
                <strong>
                  Key Concept:
                </strong>
                <br />
                {card.concept}
              </p>

              <p>
                <strong>
                  Fun Fact:
                </strong>
                <br />
                {card.funFact}
              </p>
            </div>
          )
        )}
      </div>

      {error && (
        <>
          <h3
            style={{
              color: "red",
            }}
          >
            ❌ {error}
          </h3>

          <button
            onClick={retryCard}
          >
            Retry
          </button>
        </>
      )}

      {completed && (
        <h3
          style={{
            color: "green",
          }}
        >
          ✅ All cards generated
          successfully
        </h3>
      )}
    </div>
  );
}

export default App;