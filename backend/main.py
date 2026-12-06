import io
import uuid
from fastapi import FastAPI, Depends, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import pandas as pd

from auth import get_current_user
from db import get_db
from models import Company

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

EXPECTED_COLUMNS = {"Company Name", "Address"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/me")
def me(user_id: str = Depends(get_current_user)):
    return {"user_id": user_id}

    
@app.post("/companies/import")
async def import_companies(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    contents = await file.read()
    df = pd.read_excel(io.BytesIO(contents))

    missing = EXPECTED_COLUMNS - set(df.columns)
    if missing:
        raise HTTPException(status_code=422, detail=f"Missing columns: {missing}")

    if df["Company Name"].isna().any():
        raise HTTPException(status_code=422, detail="Every row needs a Company Name")

    import_batch_id = uuid.uuid4()

    companies = []
    for _, row in df.iterrows():
        address = row["Address"] if pd.notna(row["Address"]) else None
        companies.append(
            Company(
                user_id=uuid.UUID(user_id),
                name=row["Company Name"],
                address=address,
                import_batch_id=import_batch_id,
            )
        )

    db.add_all(companies)
    db.commit()

    return {
        "import_batch_id": str(import_batch_id),
        "rows_created": len(companies),
    }