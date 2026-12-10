import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import data_manager
from app import app


class TestBackendScores(unittest.TestCase):
    def setUp(self):
        # create moc json file
        self.temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".json")
        self.temp_file.close()
        self.original_data_file = data_manager.DATA_FILE
        data_manager.DATA_FILE = self.temp_file.name

        self.client = app.test_client()


    def tearDown(self):
        # return to main path and delete com json file
        data_manager.DATA_FILE = self.original_data_file
        if os.path.exists(self.temp_file.name):
            os.remove(self.temp_file.name)


    def test_add_new_player_and_sort(self):
        player1 = {"username": "Abdu", "timePlayedMs": 30000, "timeLeftMs": 0, "score": 500}
        player2 = {"username": "Abdulhadi", "timePlayedMs": 45000, "timeLeftMs": 0, "score": 900}

        self.assertTrue(data_manager.save_player_score(player1))
        self.assertTrue(data_manager.save_player_score(player2))

        scores = data_manager.load_scores()
        self.assertEqual(len(scores), 2)
        # check if the biger score is first
        self.assertEqual(scores[0]["username"], "Abdulhadi")


    def test_update_only_if_higher_score(self):
        initial = {"username": "Abdu", "timePlayedMs": 30000, "timeLeftMs": 0, "score": 600}
        lower = {"username": "abdu", "timePlayedMs": 20000, "timeLeftMs": 0, "score": 400}
        higher = {"username": "ABDU", "timePlayedMs": 50000, "timeLeftMs": 0, "score": 850}

        data_manager.save_player_score(initial)

        # try to save small score then storged
        data_manager.save_player_score(lower)
        self.assertEqual(data_manager.load_scores()[0]["score"], 600)

        # try to save the biger score and update data in file
        data_manager.save_player_score(higher)
        scores = data_manager.load_scores()
        self.assertEqual(len(scores), 1)
        self.assertEqual(scores[0]["score"], 850)


    def test_api_post_and_get_scores(self):
        valid_payload = {
            "username": "Abdulhadi",
            "timePlayedMs": 42000,
            "timeLeftMs": 0,
            "itemsSpawnedCount": 10,
            "correctlySortedCount": 8,
            "score": 857
        }

        post_res = self.client.post("/api/scores", json=valid_payload)
        self.assertEqual(post_res.status_code, 200)

        get_res = self.client.get("/api/scores")
        self.assertEqual(get_res.status_code, 200)
        data = get_res.get_json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["username"], "Abdulhadi")


    def test_api_rejects_unfinished_game(self):
        invalid_payload = {
            "username": "Abdulhadi",
            "timePlayedMs": 10000,
            "timeLeftMs": 5000,  # game time not finish
            "score": 300
        }


        response = self.client.post("/api/scores", json=invalid_payload)
        self.assertEqual(response.status_code, 400)


if __name__ == "__main__":
    unittest.main()
