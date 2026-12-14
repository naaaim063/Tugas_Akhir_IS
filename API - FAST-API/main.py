import os
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import Depends, FastAPI, File, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.staticfiles import StaticFiles
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel

# FASTAPI
app = FastAPI(
    title="FastAPI CRUD + JWT",
    version="1.2.1",
)

# UPLOAD DIRECTORY & STATIC FILES
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
MAX_UPLOAD_BYTES = 5 * 1024 * 1024  # 5 MB

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://192.168.56.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# JWT CONFIGURATION
SECRET_KEY = "rahasia_super_aman_ganti_dengan_key_acak"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# PASSWORD HASH
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)

# HTTP BEARER
security = HTTPBearer()


# MODEL DATA
class Item(BaseModel):
    name: Optional[str] = None
    jumlah: Optional[int] = None
    description: Optional[str] = None
    price: Optional[float] = None
    kode_sku: Optional[str] = None
    jumlah_palet: Optional[int] = None
    zona: Optional[str] = None
    ikon: Optional[str] = None
    image_url: Optional[str] = None
    kategori: Optional[str] = None


class StokAdjust(BaseModel):
    delta: int


class ContactPayload(BaseModel):
    name: str
    email: Optional[str] = None
    whatsapp: Optional[str] = None
    message: str


# MODEL LOGIN
class LoginRequest(BaseModel):
    username: str
    password: str


# SIMULASI DATABASE USER
users_db = {
    "arcvault": {
        "username": "arcvault",
        "name": "Admin ArcVault",
        "hashed_password": pwd_context.hash("3000"),
        "role": "admin",
    }
}

# SIMULASI DATABASE ITEM (DIKOSONGKAN DI AWAL; TERISI OTOMATIS SAAT POST DARI FRONTEND)
items_db: dict[int, dict] = {}

# SIMULASI DATABASE PESAN KONTAK
contacts_db: list[dict] = []


# VERIFY PASSWORD
def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
        return False


# CREATE JWT TOKEN
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# GET CURRENT USER
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Token tidak valid atau telah kedaluwarsa.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    token = credentials.credentials

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        role = payload.get("role")
        if not username or not role:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = users_db.get(username)
    if user is None:
        raise credentials_exception

    return user


# ROOT
@app.get("/")
async def root():
    return {
        "message": "FastAPI CRUD API is running",
        "authentication": "JWT",
        "total_items": len(items_db),
        "total_contacts": len(contacts_db),
    }


# LOGIN
@app.post("/login")
async def login(request: LoginRequest):
    clean_username = request.username.strip().lower()
    user = users_db.get(clean_username)
    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Username atau password salah",
        )

    if not verify_password(request.password, user["hashed_password"]):
        raise HTTPException(
            status_code=401,
            detail="Username atau password salah",
        )

    access_token = create_access_token(
        {
            "sub": user["username"],
            "role": user["role"],
        }
    )
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "username": user["username"],
            "name": user.get("name", "Admin ArcVault"),
            "role": user["role"],
        },
    }


# CEK USER LOGIN
@app.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return {
        "username": current_user["username"],
        "name": current_user.get("name", "Admin ArcVault"),
        "role": current_user["role"],
    }


# KIRIM PESAN KONTAK (PUBLIK)
@app.post("/contact")
async def submit_contact(payload: ContactPayload):
    clean_name = payload.name.strip()
    clean_message = payload.message.strip()
    if not clean_name or not clean_message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Nama dan pesan wajib diisi.",
        )

    record = {
        "id": len(contacts_db) + 1,
        "name": clean_name,
        "email": (payload.email or "").strip(),
        "whatsapp": (payload.whatsapp or "").strip(),
        "message": clean_message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    contacts_db.insert(0, record)
    return {
        "message": "Pesan kontak berhasil dikirim",
        "contact": record,
    }


# LIHAT PESAN KONTAK (WAJIB JWT ADMIN)
@app.get("/contact")
async def list_contacts(current_user: dict = Depends(get_current_user)):
    return {
        "requested_by": current_user["username"],
        "total": len(contacts_db),
        "contacts": contacts_db,
    }


# UPLOAD GAMBAR (WAJIB JWT SUDAH LOGIN)
@app.post("/upload-image")
async def upload_image(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user),
):
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Format gambar tidak didukung. Gunakan PNG, JPG, JPEG, WEBP, atau GIF.",
        )

    content = await file.read()
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Ukuran gambar maksimal 5 MB.",
        )

    filename = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    with open(file_path, "wb") as f:
        f.write(content)

    return {
        "filename": filename,
        "image_url": f"/uploads/{filename}",
        "uploaded_by": current_user["username"],
    }


# CEK NEXT ITEM ID
@app.get("/items/next-id")
async def get_next_item_id():
    next_id = (max(items_db.keys()) + 1) if items_db else 1
    return {"next_item_id": next_id}


# READ ALL - GET (TIDAK WAJIB JWT)
@app.get("/items")
async def read_all_items():
    return [
        {"item_id": item_id, "item": item_data}
        for item_id, item_data in sorted(items_db.items())
    ]


# CREATE - POST (WAJIB JWT SUDAH LOGIN)
@app.post("/items/{item_id}")
async def create_item(
    item_id: int,
    item: Item,
    current_user: dict = Depends(get_current_user),
):
    if item_id in items_db:
        raise HTTPException(
            status_code=409,
            detail="Item already exists",
        )
    data = item.model_dump()
    if data.get("jumlah") is None and data.get("jumlah_palet") is not None:
        data["jumlah"] = data["jumlah_palet"]
    if (
        data.get("image_url") is None
        and isinstance(data.get("ikon"), str)
        and data["ikon"].startswith("/uploads/")
    ):
        data["image_url"] = data["ikon"]
    items_db[item_id] = data
    return {
        "message": f"Item created successfully by {current_user['username']}",
        "item_id": item_id,
        "item": items_db[item_id],
    }


# READ - GET (TIDAK WAJIB JWT)
@app.get("/items/{item_id}")
async def read_item(item_id: int):
    if item_id not in items_db:
        raise HTTPException(
            status_code=404,
            detail="Item nggak Ada",
        )
    return {
        "item_id": item_id,
        "item": items_db[item_id],
    }


# UPDATE - PUT (WAJIB JWT)
@app.put("/items/{item_id}")
async def update_item(
    item_id: int,
    item: Item,
    current_user: dict = Depends(get_current_user),
):
    if item_id not in items_db:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )
    data = item.model_dump()
    if data.get("jumlah") is None and data.get("jumlah_palet") is not None:
        data["jumlah"] = data["jumlah_palet"]
    items_db[item_id] = data
    return {
        "message": f"Item updated successfully by {current_user['username']}",
        "item_id": item_id,
        "item": items_db[item_id],
    }


# ADJUST STOK - PATCH (WAJIB JWT)
@app.patch("/items/{item_id}/stok")
async def adjust_item_stok(
    item_id: int,
    payload: StokAdjust,
    current_user: dict = Depends(get_current_user),
):
    if item_id not in items_db:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    current_stok = items_db[item_id].get("jumlah_palet")
    if current_stok is None:
        current_stok = items_db[item_id].get("jumlah") or 0

    next_stok = current_stok + payload.delta
    if next_stok < 0:
        raise HTTPException(
            status_code=400,
            detail="Stok tidak boleh kurang dari 0",
        )

    items_db[item_id]["jumlah_palet"] = next_stok
    items_db[item_id]["jumlah"] = next_stok
    return {
        "message": f"Stok updated by {current_user['username']}",
        "item_id": item_id,
        "item": items_db[item_id],
    }


# DELETE - DELETE (WAJIB JWT)
@app.delete("/items/{item_id}")
async def delete_item(
    item_id: int,
    current_user: dict = Depends(get_current_user),
):
    if item_id not in items_db:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )
    deleted_item = items_db.pop(item_id)
    return {
        "message": f"Item deleted successfully by {current_user['username']}",
        "deleted_item": deleted_item,
    }