from database.mongodb import get_database
from models.user import create_user_document
from passlib.context import CryptContext


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def create_user(
    name: str,
    email: str,
    password: str,
    education: str | None = None,
    skills: list[str] | None = None,
):
    db = get_database()

    existing_user = db.users.find_one({
        "email": email.lower().strip()
    })

    if existing_user:
        return None

    hashed_password = pwd_context.hash(password)

    user = create_user_document(
        name=name,
        email=email,
        password=hashed_password,
        education=education,
        skills=skills,
    )

    result = db.users.insert_one(user)

    user["id"] = str(result.inserted_id)
    del user["_id"]

    return user


def get_user_by_email(email: str):
    db = get_database()

    user = db.users.find_one({
        "email": email.lower().strip()
    })

    if user:
        user["id"] = str(user["_id"])
        del user["_id"]

    return user