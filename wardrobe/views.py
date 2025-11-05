from bson import ObjectId
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings

from .documents import Item
from .serializers import ItemCreateSerializer, ItemPatchSerializer, ItemOutSerializer
from shared.storage import save_uploaded_image, save_image_from_url, delete_media

def _to_out(doc: Item):
    return {
        "id": str(doc.id),
        "title": doc.title or "",
        "image_url": doc.image_url,
        "categories": doc.categories,
        "colors": doc.colors,
        "status": doc.status,
        "created_at": doc.created_at.isoformat()
    }

class ItemListCreate(APIView):
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get(self, request):
        owner = ObjectId(request.user.id)
        # simple pagination
        limit = min(int(request.query_params.get("limit", 20)), 100)
        offset = int(request.query_params.get("offset", 0))
        q = Item.objects(owner_id=owner).order_by("-created_at").skip(offset).limit(limit)
        return Response([_to_out(it) for it in q])

    def post(self, request):
        s = ItemCreateSerializer(data=request.data)
        s.is_valid(raise_exception=True)

        owner = ObjectId(request.user.id)
        title = s.validated_data.get("title", "")

        try:
            if s.validated_data.get("image"):
                rel = save_uploaded_image(s.validated_data["image"])
            else:
                rel = save_image_from_url(s.validated_data["image_url"])
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

        it = Item(owner_id=owner, title=title, image_url=rel, status="processing").save()

        # Phase 5 will enqueue a Celery task to extract features.
        # For Phase 4, mark ready so UI can show it.
        it.update(set__status="ready")
        it.reload()

        return Response(_to_out(it), status=status.HTTP_201_CREATED)

class ItemDetail(APIView):
    def get_object(self, request, item_id):
        owner = ObjectId(request.user.id)
        return Item.objects(id=ObjectId(item_id), owner_id=owner).first()

    def get(self, request, item_id):
        it = self.get_object(request, item_id)
        if not it:
            return Response({"error": "Not found"}, status=404)
        return Response(_to_out(it))

    def patch(self, request, item_id):
        it = self.get_object(request, item_id)
        if not it:
            return Response({"error": "Not found"}, status=404)
        s = ItemPatchSerializer(data=request.data, partial=True)
        s.is_valid(raise_exception=True)
        if "title" in s.validated_data:
            it.update(set__title=s.validated_data["title"])
        it.reload()
        return Response(_to_out(it))

    def delete(self, request, item_id):
        it = self.get_object(request, item_id)
        if not it:
            return Response(status=204)
        delete_media(it.image_url)
        it.delete()
        return Response(status=204)
