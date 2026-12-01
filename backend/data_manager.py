import json , os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "..", "data", "players_data.json")


def load_scores():
    try:
        if not os.path.exists(DATA_FILE):
            return []

        with open(DATA_FILE, "r", encoding="utf-8") as file:
            content = file.read().strip()
            if content == "":
                return []

            return json.loads(content)
    except Exception as error:
        print("[!]error: Failed to open JSON file ->", error)
        return None
