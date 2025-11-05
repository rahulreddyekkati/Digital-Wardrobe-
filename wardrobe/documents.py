from datetime import datetime
import mongoengine as me

class Item(me.Document):
    owner_id   = me.ObjectIdField(required=True)
    title      = me.StringField(default="")
    image_url  = me.StringField(required=True)  # /media/items/uuid.jpg
    categories = me.ListField(me.StringField(), default=[])
    colors     = me.ListField(me.StringField(), default=[])
    embedding  = me.ListField(me.FloatField(), default=[])
    status     = me.StringField(choices=["processing","ready","failed"], default="processing")
    created_at = me.DateTimeField(default=datetime.utcnow)
    updated_at = me.DateTimeField(default=datetime.utcnow)

    meta = {
        "collection": "item",
        "indexes": ["-created_at", "owner_id"]
    }
