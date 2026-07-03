from groq import Groq
from app.config.settings import GROQ_API_KEY
import json

client = Groq(api_key=GROQ_API_KEY)

def generate_usernames(interests: list[str]) -> list[str]:
    interests_str = ", ".join(interests)
    
    prompt = f"""You are a creative username generator. 
Based on these interests: {interests_str}

Generate exactly 3 creative, unique, and catchy usernames. 
Rules:
- Each username should be between 6-14 characters
- Combine words related to the interests
- Make them sound modern and cool
- Return ONLY the 3 usernames as a JSON array. No extra text.

Example format: ["CodeWizard", "GameNinja", "ReadMaster"]
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": "You are a helpful username generator."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.8,
            max_tokens=100,
        )

        content = response.choices[0].message.content.strip()
        
        # Try to parse JSON from response
        try:
            usernames = json.loads(content)
            if isinstance(usernames, list):
                return usernames[:3]
        except:
            pass

        # Fallback: extract usernames from text
        lines = content.split('\n')
        usernames = []
        for line in lines:
            clean = line.strip().strip('"').strip("'").strip('[]')
            if clean and len(clean) > 4:
                usernames.append(clean)
        
        return usernames[:3] if usernames else ["CreativeUser", "TechMaster", "IdeaGenius"]

    except Exception as e:
        print(f"Groq API Error: {e}")
        return ["CreativeUser", "TechMaster", "IdeaGenius"]
