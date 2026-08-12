from pydantic import BaseModel, EmailStr, Field


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)


class LoginResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str
    education: str | None = None
    skills: list[str] = []
    access_token: str
    token_type: str