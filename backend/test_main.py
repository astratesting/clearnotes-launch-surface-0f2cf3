import pytest
from fastapi.testclient import TestClient
from main import app, waitlist_db, waitlist_emails

client = TestClient(app)


@pytest.fixture(autouse=True)
def clear_db():
    """Clear the in-memory database before each test"""
    waitlist_db.clear()
    waitlist_emails.clear()
    yield
    waitlist_db.clear()
    waitlist_emails.clear()


def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["service"] == "ClearNotes API"


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert "status" in response.json()


def test_join_waitlist_success():
    response = client.post(
        "/api/waitlist",
        json={
            "email": "test@example.com",
            "name": "John Doe",
            "company": "Test Inc",
            "role": "engineer"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["message"] == "Successfully joined the waitlist!"
    assert data["id"] == 1


def test_join_waitlist_duplicate_email():
    # First signup
    client.post(
        "/api/waitlist",
        json={
            "email": "test@example.com",
            "name": "John Doe"
        }
    )

    # Duplicate signup
    response = client.post(
        "/api/waitlist",
        json={
            "email": "test@example.com",
            "name": "Jane Doe"
        }
    )
    assert response.status_code == 400
    assert "already on the waitlist" in response.json()["detail"]


def test_join_waitlist_invalid_email():
    response = client.post(
        "/api/waitlist",
        json={
            "email": "invalid-email",
            "name": "John Doe"
        }
    )
    assert response.status_code == 422


def test_join_waitlist_missing_name():
    response = client.post(
        "/api/waitlist",
        json={
            "email": "test@example.com",
            "name": ""  # Empty name
        }
    )
    assert response.status_code == 422


def test_get_stats():
    # Add some test data
    client.post(
        "/api/waitlist",
        json={"email": "user1@example.com", "name": "User One", "role": "founder"}
    )
    client.post(
        "/api/waitlist",
        json={"email": "user2@example.com", "name": "User Two", "role": "pm"}
    )

    response = client.get("/api/waitlist/stats")
    assert response.status_code == 200
    data = response.json()
    assert data["total_signups"] == 2
    assert data["roles"]["founder"] == 1
    assert data["roles"]["pm"] == 1
