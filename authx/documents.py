import mongoengine as me
from datetime import datetime

class User(me.Document):
    email = me.StringField(required=True, unique=True)
    password_hash = me.StringField(required=True)
    name = me.StringField()
    created_at = me.DateTimeField(default=datetime.utcnow)
    last_login_at = me.DateTimeField()

    meta = {
        "collection": "user",
        "indexes": [
            {"fields": ["email"], "unique": True},
            "-created_at",
        ],
    }
