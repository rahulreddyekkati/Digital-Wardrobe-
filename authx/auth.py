from typing import Tuple
from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework import exceptions
from bson import ObjectId
from .documents import User
from shared.security import decode_jwt

class Principal:
    """Lightweight user principal for request.user"""
    def __init__(self, mongo_id: str, email: str, name: str | None):
        self.id = mongo_id
        self.email = email
        self.name = name or ""
        self.is_authenticated = True

class JWTAuthentication(BaseAuthentication):
    keyword = b"Bearer"

    def authenticate(self, request) -> Tuple[Principal, str] | None:
        auth = get_authorization_header(request).split()
        if not auth:
            return None
        if auth[0] != self.keyword or len(auth) != 2:
            raise exceptions.AuthenticationFailed("Invalid Authorization header")

        token = auth[1].decode("utf-8")
        try:
            payload = decode_jwt(token, expected_type="access")
        except Exception as e:
            raise exceptions.AuthenticationFailed(str(e))

        user_id = payload.get("sub")
        if not user_id:
            raise exceptions.AuthenticationFailed("Invalid token")

        # Load user
        try:
            user = User.objects(id=ObjectId(user_id)).only("email", "name").first()
        except Exception:
            user = None
        if not user:
            raise exceptions.AuthenticationFailed("User not found")

        principal = Principal(str(user.id), user.email, user.name)
        return (principal, token)
