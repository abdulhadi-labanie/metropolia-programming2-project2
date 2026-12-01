from flask import Flask, request, Response, jsonify, redirect
import json , os


app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "..", "data", "players_data.json")

def load_scores():
    if not os.path.exists(DATA_FILE):
        return []

    with open(DATA_FILE, "r", encoding="utf-8") as file:
        content = file.read().strip()
        if content == "":
            return []

        return json.loads(content)
    

@app.route('/api/scores', methods=['GET'])
def index():
    return jsonify(DATA_FILE)


@app.route('api/score', methods=['POST'])
def import_player_result():
    return

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)
