from pydantic import BaseModel, Field
from typing import List

class UsernameRequest(BaseModel):
    interests: List[str] = Field(..., min_length=1, max_length=5, description="List of user interests")

class UsernameResponse(BaseModel):
    usernames: List[str] = Field(..., min_length=3, max_length=3)
    message: str = "Successfully generated usernames"
