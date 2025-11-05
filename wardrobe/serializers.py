from rest_framework import serializers

class ItemCreateSerializer(serializers.Serializer):
    title = serializers.CharField(required=False, allow_blank=True, max_length=120)
    image_url = serializers.URLField(required=False)
    image = serializers.ImageField(required=False)

    def validate(self, attrs):
        if not attrs.get("image") and not attrs.get("image_url"):
            raise serializers.ValidationError("Provide either image (file) or image_url")
        if attrs.get("image") and attrs.get("image_url"):
            raise serializers.ValidationError("Provide only one of image or image_url")
        return attrs

class ItemPatchSerializer(serializers.Serializer):
    title = serializers.CharField(required=False, allow_blank=True, max_length=120)

class ItemOutSerializer(serializers.Serializer):
    id = serializers.CharField()
    title = serializers.CharField()
    image_url = serializers.CharField()
    categories = serializers.ListField(child=serializers.CharField(), required=False)
    colors = serializers.ListField(child=serializers.CharField(), required=False)
    status = serializers.CharField()
    created_at = serializers.CharField()
