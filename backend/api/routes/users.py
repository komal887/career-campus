from fastapi import APIRouter, Depends, HTTPException, status

from middleware.auth import get_current_user
from schemas.user import UserCreate, UserResponse
from services.user_service import create_user


router = APIRouter(
    prefix="/api/users",
    tags=["Users"],
)


@router.post(
    "/",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def register_user(user_data: UserCreate):

    created_user = create_user(
        name=user_data.name,
        email=user_data.email,
        password=user_data.password,
        education=user_data.education,
        skills=user_data.skills,
    )

    if created_user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    return created_user


@router.get("/me")
def get_my_profile(
    current_user: dict = Depends(get_current_user),
):
    return current_user