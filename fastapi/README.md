# FastAPI AI Username Suggester (Task 3)

## Features
- POST /api/suggest-username
- Pydantic validation
- Groq AI integration
- Swagger docs at /docs

## Setup

```bash
cd fastapi
pip install -r requirements.txt
cp .env.example .env
# Add your GROQ_API_KEY in .env
```

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

## Test

Visit: http://localhost:8000/docs

### Example Request:

```json
{
  "interests": ["Reading", "Gaming", "Coding"]
}
```

### Example Response:

```json
{
  "usernames": ["CodeWizard", "GameNinja", "ReadMaster"],
  "message": "Successfully generated usernames"
}
```
