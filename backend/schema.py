from pydantic import BaseModel
from typing import Literal


class PlayerScoreCreate(BaseModel):
    """Schema for validating incoming player score data at Game Over"""

    username: str
    timePlayedMs: int
    timeLeftMs: Literal[0]
    itemsSpawnedCount: int
    correctlySortedCount: int
    score: int

    class Config:
        json_schema_extra = {
            "example": {
                "username": "Abdulhadi",
                "timePlayedMs": 45200,
                "timeLeftMs": 0,
                "itemsSpawnedCount": 12,
                "correctlySortedCount": 10,
                "score": 1059,
            }
        }
