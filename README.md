# AI Learning Card Generator

## Overview

AI Learning Card Generator is a real-time web application that allows users to enter a learning topic and generate educational learning cards. Cards are streamed one-by-one from the backend using WebSockets, creating a smooth real-time learning experience.

The application supports both Success Mode and Failure Mode to demonstrate real-world error handling and recovery.

---

## Features

* Generate learning cards for any topic
* Real-time card streaming using Socket.IO
* Progressive card rendering
* Success Mode simulation
* Failure Mode simulation
* Retry failed card generation
* Loading indicators
* Error handling
* Gemini AI integration with fallback mechanism
* Responsive user interface

---

## Tech Stack

### Frontend

* React.js
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO

### AI

* Google Gemini API

---

## Project Structure

```text
ai-learning-card-generator
│
├── frontend
│   ├── src
│   │   └── App.jsx
│   └── package.json
│
├── backend
│   ├── services
│   │   └── aiService.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <your-github-repository-url>
cd ai-learning-card-generator
```

---

## Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Start backend:

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## WebSocket Flow

### 1. User Enters Topic

Example:

```text
Artificial Intelligence
```

### 2. User Clicks Generate Cards

Frontend emits:

```javascript
socket.emit("generate_cards", {
  topic,
  mode,
});
```

### 3. Backend Receives Request

Backend generates three learning cards.

### 4. Cards Stream Progressively

Card 1:

```javascript
socket.emit("card_generated", card1);
```

Card 2:

```javascript
socket.emit("card_generated", card2);
```

Card 3:

```javascript
socket.emit("card_generated", card3);
```

### 5. Frontend Displays Cards

Cards appear one at a time as they arrive through the WebSocket connection.

---

## Success Mode

When Success Mode is selected:

1. Card 1 is generated and displayed.
2. Card 2 is generated and displayed.
3. Card 3 is generated and displayed.
4. Completion message appears.

Example:

```text
Card 1
Card 2
Card 3

All cards generated successfully
```

---

## Failure Mode

When Failure Mode is selected:

1. Card 1 is generated successfully.
2. Card 2 is generated successfully.
3. Card 3 fails intentionally.
4. Error message is displayed.
5. Retry button becomes available.

Example:

```text
Card 1
Card 2

Card 3 generation failed

Retry
```

---

## Retry Flow

When Retry is clicked:

Frontend emits:

```javascript
socket.emit("retry_card");
```

Backend:

1. Uses the existing WebSocket connection.
2. Generates only Card 3.
3. Sends Card 3 back to the frontend.
4. Shows completion message.

Example:

```text
Card 1
Card 2
Card 3

All cards generated successfully
```

---

## Error Handling

The application includes:

* WebSocket error handling
* Retry functionality
* Gemini API failure handling
* Fallback card generation
* Loading states

---

## Gemini AI Integration

The application attempts to generate learning cards using Gemini AI.

If Gemini API is unavailable or quota limits are exceeded, the application automatically switches to fallback card generation to ensure uninterrupted user experience.

---

## Assumptions

* Users provide valid learning topics.
* Backend and frontend run locally during development.
* Gemini API key is configured correctly.
* Internet connection is available for AI generation.

---

## Extra Features Added

* Loading indicator
* Retry mechanism
* Error recovery
* Fallback card generation
* Progressive card streaming
* Completion status message
* Clean card-based UI

---

## Future Improvements

* Dark mode
* Better animations
* Typing indicators while generating cards
* Save generated cards
* Export cards as PDF
* User authentication
* Card history

---

## Author

Sruthi

B.Tech Computer Science Engineering

MERN Stack Developer
