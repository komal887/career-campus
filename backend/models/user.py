from datetime import datetime, timezone
from bson import ObjectId


def create_user_document(
    name: str,
    email: str,
    password: str,
    role: str = "student",
    education: str | None = None,
    skills: list[str] | None = None,
):
    return {
        "_id": ObjectId(),
        "name": name,
        "email": email.lower().strip(),
        "password": password,
        "role": role,
        "education": education,
        "skills": skills or [],
        "created_at": datetime.now(timezone.utc),
        "updated_at": datetime.now(timezone.utc),
    }