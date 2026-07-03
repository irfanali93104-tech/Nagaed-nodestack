from fastapi import APIRouter, HTTPException
from app.schemas.username import UsernameRequest, UsernameResponse
from app.services.ai_service import generate_usernames

router = APIRouter()

@router.post("/suggest-username", response_model=UsernameResponse)
async def suggest_username(request: UsernameRequest):
    try:
        if not request.interests or len(request.interests) == 0:
            raise HTTPException(status_code=400, detail="At least one interest is required")

        usernames = generate_usernames(request.interests)
        
        return UsernameResponse(
            usernames=usernames,
            message="Successfully generated usernames"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating usernames: {str(e)}")
