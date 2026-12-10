from pydantic import BaseModel, Field
from typing import Literal


class PlayerScoreCreate(BaseModel):
    """Schema for validating incoming player score data at Game Over"""

    username: str = Field(min_length=2, max_length=20, pattern=r"^[a-zA-Z0-9 _-]+$")
    timePlayedMs: int = Field(ge=0)
    timeLeftMs: Literal[0]
    itemsSpawnedCount: int = Field(ge=0)
    correctlySortedCount: int = Field(ge=0)
    score: int = Field(ge=0)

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
