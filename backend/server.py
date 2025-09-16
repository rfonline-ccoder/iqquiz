from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
import json
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create data directory for JSON files
DATA_DIR = ROOT_DIR / 'data'
DATA_DIR.mkdir(exist_ok=True)

# JSON file paths
QUESTIONS_FILE = DATA_DIR / 'questions.json'
USERS_FILE = DATA_DIR / 'users.json'

# Initialize JSON files if they don't exist
def init_json_files():
    if not QUESTIONS_FILE.exists():
        with open(QUESTIONS_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False, indent=2)
    
    if not USERS_FILE.exists():
        with open(USERS_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False, indent=2)

init_json_files()

# Create the main app
app = FastAPI(title="QuizIQ API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Slovenia regions
SLOVENIA_REGIONS = [
    "Posavska", "Savinjska", "Gorenjska", "Goriška", 
    "Obalno-kraška", "Osrednjeslovenska", "Primorsko-notranjska", 
    "Pomurska", "Podravska", "Koroška", "Zasavska"
]

# Define Models
class QuestionSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    region: str
    question: str
    answer_a: str
    answer_b: str
    answer_c: str
    answer_d: str
    correct_answer: str  # 'a', 'b', 'c', or 'd'
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class QuestionSubmissionCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    region: str
    question: str
    answer_a: str
    answer_b: str
    answer_c: str
    answer_d: str
    correct_answer: str

class LanguagePreference(BaseModel):
    language: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

# Helper functions to read/write JSON
def read_json_file(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def write_json_file(file_path, data):
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2, default=str)

# API Routes
@api_router.get("/")
async def root():
    return {"message": "QuizIQ API is running"}

@api_router.get("/regions")
async def get_regions():
    return {"regions": SLOVENIA_REGIONS}

@api_router.post("/submit-question")
async def submit_question(question_data: QuestionSubmissionCreate):
    # Validate region
    if question_data.region not in SLOVENIA_REGIONS:
        raise HTTPException(status_code=400, detail="Invalid region")
    
    # Validate correct answer
    if question_data.correct_answer not in ['a', 'b', 'c', 'd']:
        raise HTTPException(status_code=400, detail="Correct answer must be 'a', 'b', 'c', or 'd'")
    
    # Create question object
    question_obj = QuestionSubmission(**question_data.dict())
    
    # Read existing questions
    questions = read_json_file(QUESTIONS_FILE)
    
    # Add new question
    questions.append(question_obj.dict())
    
    # Write back to file
    write_json_file(QUESTIONS_FILE, questions)
    
    return {"status": "success", "message": "Question submitted successfully", "id": question_obj.id}

@api_router.get("/questions")
async def get_questions():
    questions = read_json_file(QUESTIONS_FILE)
    return {"questions": questions, "count": len(questions)}

@api_router.post("/language-preference")
async def save_language_preference(preference: LanguagePreference):
    # This could be used for analytics or user preferences
    return {"status": "success", "language": preference.language}

@api_router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow(),
        "questions_count": len(read_json_file(QUESTIONS_FILE))
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)