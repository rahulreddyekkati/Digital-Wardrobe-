from datetime import datetime, timezone
from bson import ObjectId
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from mongoengine.errors import NotUniqueError
from .documents import User
from .serializers import RegisterSerializer, LoginSerializer
from shared.security import hash_password, verify_password, make_jwt, decode_jwt

class RegisterView(APIView):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        s = RegisterSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        email = s.validated_data["email"]
        name = s.validated_data.get("name") or ""
        pw_hash = hash_password(s.validated_data["password"])
        try:
            user = User(email=email, name=name, password_hash=pw_hash).save()
        except NotUniqueError:
            return Response({"error": "Email already registered"}, status=status.HTTP_409_CONFLICT)

        access, _ = make_jwt(str(user.id), "access")
        refresh, _ = make_jwt(str(user.id), "refresh")
        return Response({
            "user": {"id": str(user.id), "email": user.email, "name": user.name},
            "tokens": {"access": access, "refresh": refresh}
        }, status=status.HTTP_201_CREATED)

class LoginView(APIView):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        s = LoginSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        email = s.validated_data["email"]
        password = s.validated_data["password"]

        user = User.objects(email=email).first()
        if not user or not verify_password(password, user.password_hash):
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        user.update(set__last_login_at=datetime.now(timezone.utc))
        access, _ = make_jwt(str(user.id), "access")
        refresh, _ = make_jwt(str(user.id), "refresh")
        return Response({
            "user": {"id": str(user.id), "email": user.email, "name": user.name},
            "tokens": {"access": access, "refresh": refresh}
        })

class RefreshView(APIView):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        token = request.data.get("refresh")
        if not token:
            return Response({"error": "refresh token required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            payload = decode_jwt(token, expected_type="refresh")
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_401_UNAUTHORIZED)

        user_id = payload.get("sub")
        if not user_id or not User.objects(id=ObjectId(user_id)).first():
            return Response({"error": "invalid user"}, status=status.HTTP_401_UNAUTHORIZED)

        access, _ = make_jwt(user_id, "access")
        return Response({"access": access})

class MeView(APIView):
    def get(self, request):
        u = request.user
        return Response({"id": u.id, "email": u.email, "name": u.name})
