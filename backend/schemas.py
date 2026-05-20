from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, Any, List
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    display_name: Optional[str] = None

class UserRegister(UserBase):
    password: str = Field(..., min_length=6, description="Minimum 6 character passkey")

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserBase

class ProductBase(BaseModel):
    title: str
    category: str
    price: Optional[str] = "Free"
    is_free: Optional[bool] = True
    image: str
    before_image: Optional[str] = None
    description: Optional[str] = None
    specs: Optional[Dict[str, Any]] = None

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: str
    downloads: int
    created_at: datetime

    class Config:
        from_attributes = True

class DownloadResponse(BaseModel):
    message: str
    product_id: str
    downloads_count: int
    download_url: str
