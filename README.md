# metropolia group project - group 4

# ♻️ Recycling Center Game

**Metropolia University of Applied Sciences — Group Project (Group 4)**

🌐 **Live Demo:** [https://recycling-center-game.onrender.com](https://recycling-center-game.onrender.com) <br>
📽️ **Slices:** [https://docs.google.com/presentation/d/1QPgBulgqjNgdvW_vlleglnMYgUxmjC-bjedMqf0XMfo/edit?usp=sharing](https://docs.google.com/presentation/d/1QPgBulgqjNgdvW_vlleglnMYgUxmjC-bjedMqf0XMfo/edit?usp=sharing)

---

## 📖 Game Idea & Objective
**Recycling Center Game** is an interactive browser-based arcade game built around the United Nations Sustainable Development Goal **SDG 12: Responsible Consumption and Production**.

Players step into the role of a recycling center operator tasked with sorting incoming waste from a moving conveyor belt into the correct recycling bins (**Plastic**, **Glass**, **Bio**, and **Cardboard**) before time runs out:
- Each round starts with a **30-second** timer.
- Sorting an item into the matching container awards **+100 points** and grants **+0.7 seconds** of bonus time.
- At the end of the round, players receive an additional survival time bonus, and their highest score is saved to the global leaderboard.

---

## ✨ Main Features & Gameplay
- **Player Authentication & Session Tracking:** Username validation on login with browser `sessionStorage` persistence across views.
- **Interactive HTML5 Canvas Gameplay:** Smooth 60 FPS rendering with directional player sprites, moving conveyor belt mechanics, and collision detection.
- **Intuitive Controls:**
  - `W` `A` `S` `D` or `Arrow Keys` — Move the character around the facility.
  - `E` — Pick up a waste item from the conveyor belt (one item at a time).
  - **Auto-Sort:** Walk close to the corresponding recycling container while carrying an item to sort it automatically.
- **Persistent Global Scoreboard:** Real-time leaderboard fetching top scores, highlighting the top 3 players (Gold, Silver, Bronze), and retaining only each player's personal best record.
- **How-To-Play Guide:** Visual step-by-step instructions page for new players.

---

## 📸 Screenshots
| Movement & Facility | Waste Sorting |
| :---: | :---: |
| ![Gameplay Movement](static/sprites/image1.png) | ![Sorting Containers](static/sprites/image2.png) |

---

## 🛠️ Technologies Used
- **Languages:** Python 3.12, JavaScript (ES6+ Modules), HTML5, CSS3
- **Backend & Validation:** Flask (REST API), Pydantic (Schema & Payload Validation), Gunicorn (WSGI Production Server)
- **Frontend & Graphics:** HTML5 Canvas API, Vanilla JavaScript, Responsive CSS
- **Data Storage:** JSON file-based persistence (`players_data.json`) & Browser `sessionStorage`
- **Testing & DevOps:** Python `unittest`, Docker, Render (Cloud Deployment)
- **Tools & Version Control:** Visual Studio Code, Git, GitHub

---

## 📂 Project Structure
```text
metropolia-programming2-project2/
├── backend/
│   ├── app.py              # Flask application and REST API routes
│   ├── data_manager.py     # JSON file read/write and high-score sorting logic
│   ├── schema.py           # Pydantic validation schema for incoming scores
│   └── test_backend.py     # Unit tests for backend logic and API endpoints
├── data/
│   └── players_data.json   # Persistent leaderboard storage
├── static/
│   ├── css/                # Stylesheets for login, game, menus, and scoreboard
│   ├── html/               # Application pages (index, mainmenu, game, scoreboard, howtoplay)
│   ├── js/                 # Modular ES6 game engine, physics, rendering, and API client
│   └── sprites/            # Visual assets for player, waste items, and recycling bins
├── Dockerfile              # Container configuration for deployment
├── requirements.txt        # Python dependencies
└── README.md               # Project documentation
```

---

## 🚀 Instructions for Running the Application

### Option 1: Run Locally (Python Virtual Environment)
1. **Clone the repository:**
   ```bash
   git clone https://github.com/abdulhadi-labanie/metropolia-programming2-project2.git
   ```

2. **Create and activate a virtual environment:**
   - **Windows (PowerShell):**
     ```powershell
     python -m venv .venv
     .venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux:**
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the Flask server:**
   ```bash
   python backend/app.py
   ```

5. **Open in browser:**
   Navigate to `http://127.0.0.1:3000`

*(Optional)* **Run backend unit tests:**
```bash
python -m unittest backend/test_backend.py
```

---

### Option 2: Run with Docker
1. **Build the Docker image:**
   ```bash
   docker build -t recycling-center-game .
   ```

2. **Run the container:**
   ```bash
   docker run -p 3000:3000 recycling-center-game
   ```

3. **Open in browser:**
   Navigate to `http://localhost:3000`

---

## 🔌 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/scores` | Retrieves the sorted list of all player high scores. |
| `POST` | `/api/scores` | Validates incoming round statistics via Pydantic and updates the player's highest score. |

---

## 👥 Team Members & Division of Work
- **Abdulhadi Labanie:** Took the initiative in guiding the overall project architecture, task coordination, and technical workflow across the team—bridging frontend and backend modules, managing GitHub pull requests, and ensuring smooth integration of all game systems. Designed and built the Python Flask REST API (`/api/scores`), Pydantic data validation schemas, persistent JSON storage (`data_manager.py`), and backend unit tests. Implemented the frontend API client, the dynamic Scoreboard page, and login form validation/security. Also contributed heavily to core gameplay mechanics and bug fixes—including scoring, bonus time, conveyor item limits, single-item pickup logic, sprite rendering (player, items, and sorting bins), and containerized deployment via Docker and Render, and update README.
- **Egor Usenko:**  Responsible for the game idea, made all of the main game mechanics a.e movement, picking up and puting objects down and collisions.
- **Aliisa Majuri:**  Designed the login screen Html and CSS also the Game Over Modal and the Scoreboard Html and CSS.
- **Mimosa Turunen:** Designed and implemented the main menu HTML and CSS, and created the initial project README documentation.

---

## 🔮 Future Improvements
- Add sound effects and background music for sorting actions and countdown warnings.
- Introduce progressive difficulty levels with faster conveyor belt speeds and new waste categories (e.g., Metal, Electronics).
- Migrate persistent storage to a relational database (PostgreSQL/SQLite) for larger-scale leaderboards.
