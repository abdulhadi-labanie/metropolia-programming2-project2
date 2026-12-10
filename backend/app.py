import logging
import os
from flask import Flask, request, jsonify, redirect
from pydantic import ValidationError
from data_manager import load_scores, save_player_score
from schema import PlayerScoreCreate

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
    raw_data = request.get_json(silent=True)
    if not raw_data:
        return jsonify({"error": "Missing JSON payload"}), 400

    try:
        validated_player = PlayerScoreCreate.model_validate(raw_data)

    except ValidationError as error:
        logger.warning("[!] Rejected invalid score payload: %s", error.errors())
        return jsonify({"error": "Invalid game data"}), 400


    player_dict = validated_player.model_dump()
    is_saved = save_player_score(player_dict)

    if not is_saved:
        return jsonify({"error": "Failed to save player score"}), 500

    return jsonify({"message": "Score processed successfully"}), 200


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
