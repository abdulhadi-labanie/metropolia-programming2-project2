from flask import Flask, request, jsonify, redirect
import json
import os

app = Flask(__name__, static_folder="../static")

# Build an absolute path to data/scores.json so it works from any terminal directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "..", "data", "scores.json")


def load_scores():
    """
    Purpose: Read existing player records from the JSON file.
    Parameters: None
    Return: list (List of player dictionaries, or an empty list if file is missing or empty)
    """
    if not os.path.exists(DATA_FILE):
        return []

    with open(DATA_FILE, "r", encoding="utf-8") as file:
        content = file.read().strip()
        if content == "":
            return []
        return json.loads(content)


def save_scores(scores_list):
    """
    Purpose: Write the updated list of player records back to the JSON file.
    Parameters: scores_list (list)
    Return: None
    """
    data_folder = os.path.dirname(DATA_FILE)
    if not os.path.exists(data_folder):
        os.makedirs(data_folder)

    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump(scores_list, file, indent=4, ensure_ascii=False)


def get_player_sort_key(player):
    """
    Purpose: Extract sorting metrics (correctlySortedCount first, then timePlayedMs).
    Parameters: player (dict)
    Return: tuple (int, int)
    """
    sorted_count = player.get("correctlySortedCount", 0)
    time_played = player.get("timePlayedMs", 0)
    return (sorted_count, time_played)


@app.route("/")
def home():
    """
    Purpose: Redirect the root URL directly to the login page.
    Parameters: None
    Return: Response (Redirect to static login page)
    """
    return redirect("/static/html/index.html")


@app.route("/api/scores", methods=["GET"])
def export_leaderboard():
    """
    Purpose: Read scores from JSON, sort them from highest to lowest, and export as JSON.
    Parameters: None
    Return: Response (JSON array of sorted player records)
    """
    scores_list = load_scores()
    sorted_scores = sorted(scores_list, key=get_player_sort_key, reverse=True)
    return jsonify(sorted_scores), 200


@app.route("/api/scores", methods=["POST"])
def import_player_result():
    """
    Purpose: Receive playerData from frontend, update player's best record, and save to JSON.
    Parameters: None
    Return: Response (JSON confirmation message)
    """
    new_data = request.get_json()

    if new_data is None or "username" not in new_data:
        return jsonify({"error": "Invalid player data"}), 400

    scores_list = load_scores()
    player_found = False

    for i in range(len(scores_list)):
        existing_player = scores_list[i]

        if existing_player["username"] == new_data["username"]:
            player_found = True

            old_sorted = existing_player.get("correctlySortedCount", 0)
            new_sorted = new_data.get("correctlySortedCount", 0)

            old_time = existing_player.get("timePlayedMs", 0)
            new_time = new_data.get("timePlayedMs", 0)

            if new_sorted > old_sorted:
                scores_list[i] = new_data
            elif new_sorted == old_sorted and new_time > old_time:
                scores_list[i] = new_data

            break

    if player_found is False:
        scores_list.append(new_data)

    save_scores(scores_list)
    return jsonify({"message": "Score saved successfully"}), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)