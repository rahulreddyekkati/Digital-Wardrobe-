from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from .documents import Ping
from shared.mongo import get_db

class HealthView(APIView):
    authentication_classes = []
    permission_classes = []
    def get(self, request):
        return Response({"status": "ok", "service": "wardrobe-api"})

class DbHealthView(APIView):
    """Checks Mongo connectivity via PyMongo 'ping'."""
    authentication_classes = []
    permission_classes = []
    def get(self, request):
        db = get_db()
        # admin ping (works on regular DB handles too in modern Mongo)
        db.command("ping")
        return Response({"mongo": "ok"})

class PingView(APIView):
    """POST creates a ping doc; GET returns the latest N."""
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        msg = (request.data or {}).get("message")
        if not msg:
            return Response({"error": "message is required"}, status=status.HTTP_400_BAD_REQUEST)
        doc = Ping(message=msg).save()
        return Response({"id": str(doc.id), "message": doc.message}, status=status.HTTP_201_CREATED)

    def get(self, request):
        limit = int(request.query_params.get("limit", 5))
        docs = Ping.objects.order_by("-created_at").limit(limit)
        return Response([
            {"id": str(d.id), "message": d.message, "created_at": d.created_at.isoformat()}
            for d in docs
        ])
