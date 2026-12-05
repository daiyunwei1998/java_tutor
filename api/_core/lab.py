"""Network lab for the Web Map's DevTools chapter: a tiny pretend volunteer API that answers real HTTP requests.

Students press buttons on the page, the browser sends these requests, and they inspect them in the real
DevTools Network tab. Nothing is stored (sign-up ids are random), so it is safe to call from anywhere.
Every response carries an `X-Lab-Code` header with a random word, so a question can only be answered by
actually looking at the response headers in DevTools.
"""
from __future__ import annotations

import json
import secrets

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse, RedirectResponse, Response

router = APIRouter(prefix="/api/lab")

SHIFTS = [
    {"id": 1, "title": "Food bank: sorting", "date": "2026-12-05", "slots": 4},
    {"id": 2, "title": "Park clean-up", "date": "2026-12-06", "slots": 6},
    {"id": 3, "title": "Reading buddies", "date": "2026-12-07", "slots": 2},
]
WORDS = ["maple", "otter", "comet", "pebble", "lantern", "harbor", "violet", "falcon", "meadow", "ember",
         "puffin", "glacier", "cobalt", "willow", "saffron", "tundra", "coral", "thistle", "nimbus", "quartz"]


def _code() -> str:
    return f"{secrets.choice(WORDS)}-{secrets.randbelow(90) + 10}"


def _send(resp: Response) -> Response:
    resp.headers["X-Lab-Code"] = _code()
    resp.headers["Cache-Control"] = "no-store"  # every button press really reaches the server
    return resp


def _json(status: int, body) -> Response:
    return _send(JSONResponse(status_code=status, content=body))


def _error(status: int, error: str, message: str) -> Response:
    return _json(status, {"status": status, "error": error, "message": message})


@router.get("/shifts")
def lab_shifts():
    return _json(200, SHIFTS)


@router.get("/shifts/{shift_id}")
def lab_shift(shift_id: int):
    shift = next((s for s in SHIFTS if s["id"] == shift_id), None)
    return _json(200, shift) if shift else _error(404, "Not Found", f"No shift {shift_id}")


@router.post("/shifts/{shift_id}/signups")
async def lab_signup(shift_id: int, request: Request):
    if not any(s["id"] == shift_id for s in SHIFTS):
        return _error(404, "Not Found", f"No shift {shift_id}")
    try:
        body = json.loads(await request.body() or b"null")
    except ValueError:
        return _error(400, "Bad Request", "The body is not valid JSON")
    name = body.get("volunteer") if isinstance(body, dict) else None
    if not isinstance(name, str) or not name.strip():
        return _error(400, "Bad Request", "volunteer must not be empty")
    new_id = secrets.randbelow(900) + 100
    resp = _json(201, {"id": new_id, "shiftId": shift_id, "volunteer": name.strip()[:40]})
    resp.headers["Location"] = f"/api/lab/signups/{new_id}"
    return resp


@router.delete("/signups/{signup_id}")
def lab_cancel(signup_id: int):
    return _send(Response(status_code=204))


@router.get("/old-shifts")
def lab_old_link():
    """An old address that moved: 301 with a Location header; the browser follows it by itself."""
    return _send(RedirectResponse("/api/lab/shifts", status_code=301))
