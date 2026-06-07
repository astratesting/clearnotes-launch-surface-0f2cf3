from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, validator
from typing import Optional, List
from datetime import datetime
import os
from dotenv import load_dotenv
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import json

load_dotenv()

app = FastAPI(
    title="ClearNotes API",
    description="Backend API for ClearNotes landing page waitlist",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# In-memory storage (replace with database in production)
waitlist_db: List[dict] = []
waitlist_emails = set()


class WaitlistEntry(BaseModel):
    email: EmailStr
    name: str
    company: Optional[str] = None
    role: Optional[str] = None

    @validator('name')
    def name_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Name is required')
        return v.strip()


class WaitlistResponse(BaseModel):
    success: bool
    message: str
    id: Optional[int] = None


def send_notification_email(entry: WaitlistEntry):
    """Send notification email to admin about new waitlist signup"""
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    admin_email = os.getenv("ADMIN_EMAIL")

    if not all([smtp_host, smtp_user, smtp_pass, admin_email]):
        print("Email credentials not configured, skipping notification")
        return

    try:
        msg = MIMEMultipart()
        msg['From'] = smtp_user
        msg['To'] = admin_email
        msg['Subject'] = f"New ClearNotes Waitlist Signup: {entry.name}"

        body = f"""
New waitlist signup:

Name: {entry.name}
Email: {entry.email}
Company: {entry.company or 'Not provided'}
Role: {entry.role or 'Not provided'}
Time: {datetime.utcnow().isoformat()}

Total signups: {len(waitlist_db)}
        """

        msg.attach(MIMEText(body, 'plain'))

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)

    except Exception as e:
        print(f"Failed to send notification email: {e}")


def send_welcome_email(entry: WaitlistEntry):
    """Send welcome email to the user confirming waitlist signup"""
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")

    if not all([smtp_host, smtp_user, smtp_pass]):
        print("Email credentials not configured, skipping welcome email")
        return

    try:
        msg = MIMEMultipart()
        msg['From'] = smtp_user
        msg['To'] = entry.email
        msg['Subject'] = "Welcome to ClearNotes - You're on the list!"

        body = f"""
Hi {entry.name},

Thanks for joining the ClearNotes waitlist! 🎉

We're building a calm system for meeting clarity — AI notes that join your calls automatically and deliver clear action items to your inbox.

We'll notify you as soon as early access is available.

In the meantime, follow us on Twitter @clearnotes for updates.

Warmly,
The ClearNotes Team
        """

        msg.attach(MIMEText(body, 'plain'))

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)

    except Exception as e:
        print(f"Failed to send welcome email: {e}")


@app.get("/")
async def root():
    return {
        "service": "ClearNotes API",
        "status": "operational",
        "version": "1.0.0"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}


@app.post("/api/waitlist", response_model=WaitlistResponse)
async def join_waitlist(entry: WaitlistEntry, background_tasks: BackgroundTasks):
    # Check if email already exists
    if entry.email in waitlist_emails:
        raise HTTPException(
            status_code=400,
            detail="This email is already on the waitlist"
        )

    # Create entry
    entry_id = len(waitlist_db) + 1
    entry_data = {
        "id": entry_id,
        "email": entry.email,
        "name": entry.name,
        "company": entry.company,
        "role": entry.role,
        "created_at": datetime.utcnow().isoformat()
    }

    waitlist_db.append(entry_data)
    waitlist_emails.add(entry.email)

    # Send emails in background
    background_tasks.add_task(send_notification_email, entry)
    background_tasks.add_task(send_welcome_email, entry)

    return WaitlistResponse(
        success=True,
        message="Successfully joined the waitlist!",
        id=entry_id
    )


@app.get("/api/waitlist/stats")
async def get_stats():
    return {
        "total_signups": len(waitlist_db),
        "companies": len(set(e.get("company") for e in waitlist_db if e.get("company"))),
        "roles": {
            role: sum(1 for e in waitlist_db if e.get("role") == role)
            for role in ["founder", "pm", "engineer", "designer", "other"]
        }
    }


@app.get("/api/waitlist/list")
async def list_waitlist(limit: int = 100, offset: int = 0):
    """Admin endpoint to list waitlist entries (add auth in production)"""
    admin_secret = os.getenv("ADMIN_SECRET")
    if not admin_secret:
        raise HTTPException(status_code=403, detail="Not authorized")

    return {
        "total": len(waitlist_db),
        "limit": limit,
        "offset": offset,
        "entries": waitlist_db[offset:offset + limit]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
