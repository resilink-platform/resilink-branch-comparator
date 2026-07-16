# Branch Reality Score — Backend

FastAPI microservice for Resilink's Branch Reality Score product.

## Local Development

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

## Run Tests

```bash
cd backend
pytest tests/ -v
```

## Test the API with curl

```bash
# Health check
curl http://localhost:8000/health

# Config (branch list + priorities)
curl http://localhost:8000/api/v1/config | python -m json.tool

# Compare three branches
curl -s -X POST http://localhost:8000/api/v1/compare \
  -H "Content-Type: application/json" \
  -d '{
    "priorityOrder": ["income","procedures","workLife","superSpec","prestige"],
    "branches": ["Orthopedics","Radiology","Dermatology"]
  }' | python -m json.tool
```

## Docker

```bash
cd backend
docker build -t resilink-brs-api .
docker run -p 8000:8000 \
  -e ALLOWED_ORIGINS="http://localhost:3000" \
  -e ENV=production \
  resilink-brs-api
```

## Environment Variables

| Variable          | Default                                                               | Description                        |
|-------------------|-----------------------------------------------------------------------|------------------------------------|
| `ALLOWED_ORIGINS` | `http://localhost:3000,https://resilink.co.in,https://www.resilink.co.in` | Comma-separated CORS origins   |
| `RATE_LIMIT`      | `30/minute`                                                           | slowapi rate limit for /compare    |
| `LOG_LEVEL`       | `INFO`                                                                | Python logging level               |
| `ENV`             | `development`                                                         | Hides /docs in production          |
| `PORT`            | `8000`                                                                | Uvicorn port (Railway-compatible)  |

## Architecture

```
app/
  config.py          — pydantic-settings env config
  main.py            — FastAPI app, CORS, rate limiting, logging
  api/
    routes.py        — HTTP endpoints
    schemas.py       — Request/response Pydantic models + validation
  core/
    scorer.py        — Normalized weighted average scoring (0-100)
    explainer.py     — Deterministic rule-based explanations
  data/
    repository.py    — BranchRepository ABC + StaticBranchRepository
    branches.json    — Metric seeds (server-side only)
    content.json     — Insight + shadow reality copy
    priorities.json  — Priority dimension definitions
  domain/
    models.py        — Domain Pydantic models
```

Swap `StaticBranchRepository` for a `PostgresBranchRepository` in `repository.py`
to migrate to RRIS-derived live scores — no changes to `core/` or `api/` required.
