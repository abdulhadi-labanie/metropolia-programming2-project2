import json , os
import logging

logger = logging.getLogger(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "..", "data")
DATA_FILE = os.path.join(DATA_DIR, "players_data.json")


def load_scores() -> list[dict] | None:
    try:
        if not os.path.exists(DATA_FILE):
            return []

        with open(DATA_FILE, "r", encoding="utf-8") as file:
            content = file.read().strip()
            if content == "":
                return []

            return json.loads(content)
    except Exception as error:
        logger.error("[!!] Failed to open or parse JSON file: %s", error)
        return None


def save_player_score(new_player: dict) -> str:
    scores = load_scores()
    if scores is None:
        return "error"

    player_exists = False
    for index in range(len(scores)):
        # is player exists
        if scores[index]["username"].lower() == new_player["username"].lower():
            player_exists = True

            if new_player["score"] > scores[index]["score"]:
                scores[index] = new_player
                logger.info("[+] Updated high score for player: %s", new_player["username"])
            else:
                logger.info("[+] Kept existing higher score for player: %s", new_player["username"])
                return True
            break

    # storge new data
    if not player_exists:
        scores.append(new_player)
        logger.info("[+] Added new player score: %s", new_player["username"])

    scores.sort(key=lambda item: item["score"], reverse=True)

    try:
        os.makedirs(DATA_DIR, exist_ok=True)
        with open(DATA_FILE, "w", encoding="utf-8") as file:
            json.dump(scores, file, ensure_ascii=False, indent=2)
        return True
    except Exception as error:
        logger.error("[!!] Failed to write JSON file: %s", error)
        return False
