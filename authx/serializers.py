from rest_framework import serializers
from email_validator import validate_email, EmailNotValidError

class RegisterSerializer(serializers.Serializer):
    email = serializers.CharField()
    password = serializers.CharField(min_length=8, max_length=128)
    name = serializers.CharField(required=False, allow_blank=True, max_length=80)

    def validate_email(self, value):
        try:
            valid = validate_email(value, check_deliverability=False)
            return valid.email
        except EmailNotValidError as e:
            raise serializers.ValidationError(str(e))

class LoginSerializer(serializers.Serializer):
    email = serializers.CharField()
    password = serializers.CharField()
