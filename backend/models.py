import datetime
from sqlalchemy import Column, String, Integer, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    display_name = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    downloads = relationship("Download", back_populates="user")

class Product(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, index=True) # supports custom id strings or UUIDs
    title = Column(String, nullable=False)
    category = Column(String, nullable=False)  # LUTs, Presets, Templates, Motion, AI Prompts
    price = Column(String, default="Free")
    is_free = Column(Boolean, default=True)
    downloads = Column(Integer, default=0)
    image = Column(String, nullable=False)
    before_image = Column(String, nullable=True)
    description = Column(String, nullable=True)
    specs = Column(JSON, nullable=True)  # File shape format, log curves, weights, exposure bias...
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    download_logs = relationship("Download", back_populates="product")

class Download(Base):
    __tablename__ = "downloads"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    product_id = Column(String, ForeignKey("products.id", ondelete="CASCADE"), nullable=False)
    downloaded_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="downloads")
    product = relationship("Product", back_populates="download_logs")
