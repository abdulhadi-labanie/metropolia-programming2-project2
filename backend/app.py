from flask import Flask, request, jsonify, redirect
from data_manager import load_scores

app = Flask(__name__, static_folder="../static", static_url_path="/static")
app.secret_key = os.getenv("SECRET_KEY", "recycling-game-secret-key")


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


@app.route('/api/scores', methods=['POST'])
def import_player_result():
    return


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
