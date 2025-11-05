import os, jwt
from datetime import datetime, timedelta, timezone
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

JWT_SECRET = os.getenv("JWT_SECRET", "dev-change-me")
JWT_ALG = "HS256"
ACCESS_TTL_MIN = int(os.getenv("JWT_ACCESS_TTL_MIN", "30"))
REFRESH_TTL_DAYS = int(os.getenv("JWT_REFRESH_TTL_DAYS", "7"))

_ph = PasswordHasher()

def hash_password(plain: str) -> str:
    return _ph.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:
    try:
        _ph.verify(hashed, plain)
        return True
    except VerifyMismatchError:
        return False

def _exp_for(token_type: str) -> datetime:
    now = datetime.now(timezone.utc)
    if token_type == "access":
        return now + timedelta(minutes=ACCESS_TTL_MIN)
    if token_type == "refresh":
        return now + timedelta(days=REFRESH_TTL_DAYS)
    raise ValueError("unknown token type")

def make_jwt(sub: str, token_type: str = "access") -> tuple[str, int]:
    now = datetime.now(timezone.utc)
    exp = _exp_for(token_type)
    payload = {
        "sub": sub,           
        "type": token_type,  
        "iat": int(now.timestamp()),
        "exp": int(exp.timestamp()),
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)
    return token, payload["exp"]

def decode_jwt(token: str, expected_type: str | None = None) -> dict:
    payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
    if expected_type and payload.get("type") != expected_type:
        raise jwt.InvalidTokenError("wrong token type")
    return payload
