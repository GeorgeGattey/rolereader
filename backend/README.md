# RoleReader Backend

A minimal FastAPI app exposing a single `GET /health` endpoint.

## Run locally

From the `backend/` directory:

# Setup

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

# Run

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at http://localhost:8000. Try it with:

```bash
curl http://localhost:8000/health
```

CORS is configured to allow requests from the Vite dev server at
http://localhost:5173.
