import logging
import os
from flask import Flask, request, jsonify, redirect
from data_manager import load_scores, save_player_score

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_FILE = os.path.join(BASE_DIR, "error.log")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    handlers=[
        logging.FileHandler(LOG_FILE, encoding="utf-8"),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)
app = Flask(__name__, static_folder="../static", static_url_path="/static")


@app.route("/")
def index():
    """Redirect root URL directly to the login page."""
    return redirect("/static/html/index.html")


@app.route('/api/scores', methods=['GET'])
def get_all_scores():
    scores = load_scores()

    if scores is None:
        return jsonify({"error": "Failed to load leaderboard data"}), 500
    
    return jsonify(scores), 200


@app.route("/api/scores", methods=["POST"])
def import_player_result():
    player_data = request.get_json()

    if not player_data or player_data.get("timeLeftMs") != 0:
        logger.warning("[!] Rejected invalid score payload: %s", player_data)
        return jsonify({"error": "Invalid game data"}), 400

    is_saved = save_player_score(player_data)

    if not is_saved:
        return jsonify({"error": "Failed to save player score"}), 500

    return jsonify({"message": "Score processed successfully"}), 200


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
