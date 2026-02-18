from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import our custom routers
from app.api.auth import router as auth_router
from app.api.matcher import router as matcher_router

app = FastAPI(title="VETTER AI - Pro")

# Configure CORS so your React frontend (Port 5173) can talk to this Backend (Port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Authentication routes (Login/Register)
app.include_router(auth_router, prefix="/auth", tags=["Authentication"])

# AI Matching routes (Resume Upload/Processing)
# We keep the prefix empty or use /api so the endpoint is http://127.0.0.1:8000/match
app.include_router(matcher_router, tags=["AI Matcher"])

@app.get("/")
def root():
    return {
        "status": "VETTER AI Backend Running",
        "version": "1.0.0",
        "capabilities": ["Authentication", "AI Resume Matching"]
    }