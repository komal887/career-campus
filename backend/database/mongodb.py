import os
from pathlib import Path

import certifi
from dotenv import load_dotenv
from pymongo import MongoClient


BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")


MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")


client = MongoClient(
    MONGODB_URL,
    tls=True,
    tlsCAFile=certifi.where(),
)


db = client[DATABASE_NAME]


def get_database():
    return db


def test_database_connection():
    try:
        client.admin.command("ping")
        return True

    except Exception as e:
        print(f"MongoDB connection error: {e}")
        return False