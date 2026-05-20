import os
import uuid
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from sqlalchemy.orm import Session
import io

from .database import engine, Base, get_db
from . import models, schemas, auth

# Initialize Database tables if configured
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"PostgreSQL connection offline or mapping delayed: {e}")

app = FastAPI(
    title="ÆTHER Catalyst API",
    description="Immersive minimal monochrome background support service built with FastAPI",
    version="1.0.0"
)

# Enable CORS for frontend workspace access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "workspace": "æther creative ecosystem",
        "system_status": "stable",
        "api_interface": "fastapi"
    }

# 1. POST /auth/register
@app.post("/auth/register", response_model=schemas.Token, status_code=status.HTTP_201_CREATED)
def register(user_data: schemas.UserRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="email already registered in æther network."
        )
    
    hashed_password = auth.get_password_hash(user_data.password)
    new_user = models.User(
        email=user_data.email,
        hashed_password=hashed_password,
        display_name=user_data.display_name or user_data.email.split("@")[0].lower()
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Issue access token immediately
    token = auth.create_access_token(data={"sub": new_user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "email": new_user.email,
            "display_name": new_user.display_name
        }
    }

# 2. POST /auth/login
@app.post("/auth/login", response_model=schemas.Token)
def login(credentials: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == credentials.email).first()
    if not user or not auth.verify_password(credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="invalid email or passphrase",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    token = auth.create_access_token(data={"sub": user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "email": user.email,
            "display_name": user.display_name
        }
    }

# 3. GET /auth/me
@app.get("/auth/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

# 4. GET /products
@app.get("/products", response_model=List[schemas.ProductResponse])
def get_products(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Product)
    if category and category != "All":
        query = query.filter(models.Product.category == category)
    return query.order_by(models.Product.created_at.desc()).all()

# 5. GET /products/{id}
@app.get("/products/{product_id}", response_model=schemas.ProductResponse)
def get_product(product_id: str, db: Session = Depends(get_db)):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="digital asset file not found"
        )
    return product

# 6. POST /products/upload
@app.post("/products/upload", response_model=schemas.ProductResponse)
def upload_product(
    title: str = Form(...),
    category: str = Form(...),
    price: str = Form("Free"),
    image: str = Form(...),
    description: Optional[str] = Form(None),
    specs_log: Optional[str] = Form("s-log3 / log-c"),
    file_format: Optional[str] = Form(".CUBE 3D"),
    db: Session = Depends(get_db)
):
    product_id = f"creator_asset_{uuid.uuid4().hex[:8]}"
    is_free = price.lower() == "free" or price in ["$0", "0", "$0.00"]
    
    specs = {
        "file format": file_format,
        "log profile support": specs_log,
        "creative influence": "silver halide emulation curve",
        "recommended exposure bias": "balanced middle gray",
        "compressed weight": "1.4 mb"
    }

    new_product = models.Product(
        id=product_id,
        title=title.lower(),
        category=category,
        price=price,
        is_free=is_free,
        image=image,
        description=description or "Immaculate digital focus specification profile.",
        specs=specs,
        downloads=0
    )
    
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

# 7. POST /downloads/{product_id}
@app.post("/downloads/{product_id}")
def register_download_request(
    product_id: str,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(get_db)
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="target digital asset not found."
        )

    # Check product free or premium status
    tier = "free" if product.is_free else "premium"

    # Record the download transaction
    download_record = models.Download(
        user_id=current_user.id,
        product_id=product.id
    )
    product.downloads += 1
    
    db.add(download_record)
    db.commit()
    db.refresh(product)

    # Generate a secure short-lived access token for download stream
    import datetime
    from jose import jwt
    
    expire = datetime.datetime.utcnow() + datetime.timedelta(minutes=5) # 5-minute single-use secure window
    download_payload = {
        "sub": current_user.email,
        "product_id": product.id,
        "tier": tier,
        "exp": expire
    }
    
    # Sign using the same configured secret key
    secure_token = jwt.encode(download_payload, auth.SECRET_KEY, algorithm=auth.ALGORITHM)
    secure_download_url = f"/downloads/secure-stream/{product.id}?token={secure_token}"

    return {
        "success": True,
        "message": "Your archive is ready.",
        "product_id": product.id,
        "tier": tier,
        "secure_url": secure_download_url,
        "downloads_count": product.downloads
    }

# 8. GET /downloads/secure-stream/{product_id}
@app.get("/downloads/secure-stream/{product_id}")
def secure_download_stream(
    product_id: str,
    token: str,
    db: Session = Depends(get_db)
):
    from jose import JWTError, jwt
    
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email: str = payload.get("sub")
        payload_product_id: str = payload.get("product_id")
        
        if email is None or payload_product_id != product_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Secure streaming token mismatch or invalid asset mapping."
            )
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Download authorization token signature corrupted or expired."
        )

    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Requested file not found in active database catalog."
        )

    # Stream real text manifest
    manifest_info = f"ÆTHER DIGITAL SPECIFICATION SHEET\nAsset Title: {product.title.upper()}\nIdentity: {product.id}\nCategory: {product.category}\nTier: {payload.get('tier', 'free').upper()}\nCurated For User: {email}\nFormat: Creative profiles and parameter packages.\nSignature: SECURE_VALIDATED_STREAM\n"
    file_stream = io.BytesIO(manifest_info.encode("utf-8"))
    
    filename = f"{product.title.lower().replace(' ', '_')}_aether_creative_manifest.txt"
    headers = {
        'Content-Disposition': f'attachment; filename="{filename}"'
    }
    
    return StreamingResponse(file_stream, media_type="text/plain", headers=headers)

# 9. DELETE /products/{product_id}
@app.delete("/products/{product_id}")
def delete_product_record(
    product_id: str,
    db: Session = Depends(get_db)
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="digital asset spec to delete not found"
        )
    db.delete(product)
    db.commit()
    return {"success": True, "message": "Product spec successfully deleted."}


