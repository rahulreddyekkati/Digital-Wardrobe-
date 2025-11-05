import mongoengine as me
from datetime import datetime

class Ping(me.Document):
    message = me.StringField(required=True)
    created_at = me.DateTimeField(default=datetime.utcnow)

    meta = {
        "collection": "ping",
        "indexes": ["-created_at"]
    }
