# AI-First CRM HCP Module - Log Interaction Screen

## Overview
This project is a technical implementation of an **AI-first Customer Relationship Management (CRM)** system, specifically focusing on the **HCP (Healthcare Professional) Module**. The core feature is the **Log Interaction Screen**, which offers a split-screen interface: a read-only, AI-driven structured form on the left, and a conversational chat interface on the right.

The system uses an **AI Agent (LangGraph + Groq LLM)** to listen to the user's natural language input, extract relevant details (HCP name, date, topics, sentiment, etc.), and intelligently fill or update the form in real-time.

## Features
-   **AI-Driven Form Filling**: The form is read-only and controlled entirely by the AI.
-   **Conversational Interface**: Users log interactions by chatting naturally (e.g., "Met with Dr. Smith...").
-   **Smart Corrections**: The AI handles corrections (e.g., "Change name to Dr. Jay") without losing other context.
-   **Full Field Control**: AI populates Attendees, Materials Shared, Samples Distributed, Outcomes, and Follow-up Actions.
-   **Sentiment Analysis**: Automatically infers sentiment (Positive/Neutral/Negative) from the conversation.
-   **Draft Mode**: Supports partial updates and maintains a "draft" state during the conversation.

## Tech Stack
-   **Frontend**: React (Vite), Redux Toolkit (State Management), Vanilla CSS (Glassmorphism UI).
-   **Backend**: Python, FastAPI.
-   **AI Framework**: LangGraph, LangChain.
-   **LLM**: Groq (`llama-3.3-70b-versatile`).
-   **Database**: SQLAlchemy (SQLite for local demo, compatible with PostgreSQL/MySQL).
-   **Font**: Google Inter.

## Project Structure
```
/
├── backend/            # FastAPI Backend & AI Agent
│   ├── agent.py        # LangGraph Agent Definition
│   ├── tools.py        # AI Tools (Log, Edit, Search, etc.)
│   ├── main.py         # API Endpoints
│   ├── models.py       # Database Models
│   └── ...
└── frontend/           # React Frontend
    ├── src/
    │   ├── components/ # InteractionForm, ChatInterface
    │   ├── store/      # Redux Slices
    │   └── ...
    └── ...
```

## Setup Instructions

### Prerequisites
-   Node.js & npm
-   Python 3.8+
-   Groq API Key

### 1. Backend Setup
1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create and activate a virtual environment:
    ```bash
    python -m venv venv
    # Windows:
    .\venv\Scripts\activate
    # Mac/Linux:
    source venv/bin/activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Create a `.env` file in `backend/` and add your Groq API Key:
    ```
    GROQ_API_KEY=your_groq_api_key_here
    ```
5.  Run the server:
    ```bash
    uvicorn main:app --reload
    ```
    The backend runs on `http://localhost:8000`.

### 2. Frontend Setup
1.  Open a new terminal and navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The frontend runs on `http://localhost:5173`.

## Usage
1.  Open `http://localhost:5173` in your browser.
2.  Type in the chat window to log an interaction.
    -   *Example*: "Log a meeting with Dr. John Smith. We discussed Product X. He was positive."
3.  Watch the form fill automatically.
4.  Make corrections if needed: "Actually, it was Dr. Jay."

## License
MIT
