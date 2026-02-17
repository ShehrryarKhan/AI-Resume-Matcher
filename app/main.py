from fastapi import FastAPI
from app.api.routes import router

app = FastAPI(title="AI Resume Matcher")

app.include_router(router)

@app.get("/")
def root():
    return {"message": "AI Resume Matcher API Running"}
