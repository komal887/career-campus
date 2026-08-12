from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.routes.users import router as user_router
from api.routes.auth import router as auth_router
from database.mongodb import test_database_connection


app = FastAPI(
    title="Career Campus API",
    description="AI-powered career guidance platform",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# API routes
app.include_router(user_router)
app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "message": "Career Campus API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/health/db")
def database_health_check():
    if test_database_connection():
        return {
            "status": "healthy",
            "database": "MongoDB Atlas"
        }

    return {
        "status": "unhealthy",
        "database": "MongoDB Atlas"
    }