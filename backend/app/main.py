import os
from fastapi import FastAPI
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "DefaultAppName")

app = FastAPI(title=APP_NAME)

# Allow frontend (Vite) to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"] for more security
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock repo data
sample_repos = [
    "fastapi-example",
    "semantic-search-engine",
    "vite-react-starter",
    "backend-service",
    "frontend-ui",
]

@app.get("/")
def root():
    return {"message": "API is running 🚀"}

@app.get("/search")
def search(query: str):
    matches = [r for r in sample_repos if query.lower() in r.lower()]
    return {"results": matches}
