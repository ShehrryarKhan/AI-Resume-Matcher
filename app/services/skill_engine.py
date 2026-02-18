import re

SKILLS_DB = [
    "python", "javascript", "react", "node", "sql", "aws", "docker", 
    "kubernetes", "machine learning", "fastapi", "django", "typescript",
    "pytorch", "tensorflow", "ci/cd", "mongodb", "postgresql"
]

def extract_skills(text):
    text = text.lower()
    # Remove special characters but keep spaces
    clean_text = re.sub(r'[^a-z0-9\s]', '', text)
    
    found_skills = []
    for skill in SKILLS_DB:
        # Use regex to find whole words only (prevents 'java' matching 'javascript')
        if re.search(rf'\b{skill}\b', clean_text):
            found_skills.append(skill)
            
    return list(set(found_skills))