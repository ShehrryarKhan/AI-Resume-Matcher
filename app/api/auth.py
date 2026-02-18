from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from app.core.security import hash_password, verify_password, create_access_token

router = APIRouter()

# HARDCODE A USER SO YOU DON'T HAVE TO REGISTER EVERY TIME
users_db = [
    {
        "email": "test@me.com",
        "password": hash_password("123456")
    }
]

class UserAuth(BaseModel):
    email: EmailStr
    password: str

@router.post("/register")
async def register(user: UserAuth):
    if any(u['email'] == user.email for u in users_db):
        raise HTTPException(status_code=400, detail="User already registered")
    
    hashed = hash_password(user.password)
    users_db.append({"email": user.email, "password": hashed})
    return {"message": "User created successfully"}

@router.post("/login")
async def login(user: UserAuth):
    # Find the user in our list
    db_user = next((u for u in users_db if u['email'] == user.email), None)
    
    if not db_user:
        raise HTTPException(status_code=401, detail="User not found")
        
    if not verify_password(user.password, db_user['password']):
        raise HTTPException(status_code=401, detail="Invalid password")
    
    token = create_access_token(data={"sub": user.email})
    return {"access_token": token, "token_type": "bearer"}