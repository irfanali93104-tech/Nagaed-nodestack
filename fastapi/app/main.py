from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.username import router as username_router

app = FastAPI(
    title="FastAPI AI Username Suggester",
    description="AI-powered username suggestion microservice using Groq",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(username_router, prefix="/api", tags=["Username Suggestion"])

@app.get("/")
async def root():
    return {"message": "FastAPI AI Microservice is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
