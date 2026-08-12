from database.mongodb import get_database
from passlib.context import CryptContext
from utils.jwt import create_access_token


pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def authenticate_user(email: str, password: str):
    db = get_database()

    user = db.users.find_one({
        "email": email.lower().strip()
    })

    if not user:
        return None

    if not verify_password(password, user["password"]):
        return None

    user_id = str(user["_id"])

    access_token = create_access_token({
        "sub": user_id,
        "email": user["email"],
        "role": user.get("role", "student"),
    })

    user["id"] = user_id

    del user["_id"]
    del user["password"]

    user["access_token"] = access_token
    user["token_type"] = "bearer"

    return user