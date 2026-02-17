from fastapi import APIRouter, UploadFile, File, Form
from app.services.resume_parser import extract_text_from_pdf
from app.services.job_matcher import calculate_match_score

router = APIRouter()

@router.post("/match")
async def match_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    resume_text = extract_text_from_pdf(resume.file)
    score = calculate_match_score(resume_text, job_description)

    return {
        "match_score": score
    }
