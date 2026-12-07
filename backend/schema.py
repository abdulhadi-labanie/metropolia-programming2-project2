from pydantic import BaseModel, Field
from typing import Literal, Optional


class PlayerScoreCreate(BaseModel):
    """Schema for validating incoming player score data at Game Over"""

    username: str
    timePlayedMs: int
    timeLeftMs: Literal[0]
    itemsSpawnedCount: int
    correctlySortedCount: int
    score: int
    totalItemsSpawnedcount: Optional[int]


    class Config:
        json_schema_extra = {
            "example": {
                "username": "Abdulhadi",
                "timePlayedMs": 45200,
                "timeLeftMs": 0,
                "itemsSpawnedCount": 4,
                "correctlySortedCount": 10,
                "score": 1059,
                "totalItemsSpawnedcount": 12
            }
        }


class ScoreSaveResponse(BaseModel):
    """Response schema returned after processing a player's score"""

    status: str = Field(..., description="Operation outcome: created, updated, or unchanged")
    message: str = Field(..., description="Human-readable status message")
    data: PlayerScoreCreate = Field(..., description="Stored player score record")
