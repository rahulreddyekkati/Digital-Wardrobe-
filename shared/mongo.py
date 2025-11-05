import os
import mongoengine as me
from pymongo import MongoClient

# Keep singletons so imports don't reconnect
_ME_CONNECTED = False
_PYMONGO_CLIENT = None
_DB_NAME = os.getenv("MONGODB_DB_NAME") or "wardrobe_dev"

def init_mongo():
    """Initialize MongoEngine + a fallback PyMongo client."""
    global _ME_CONNECTED, _PYMONGO_CLIENT
    uri = os.getenv("MONGODB_URI")
    if not uri:
        raise RuntimeError("MONGODB_URI is missing from .env")

    if not _ME_CONNECTED:
        # MongoEngine default alias = "default"
        me.connect(host=uri, alias="default", uuidRepresentation="standard")
        _ME_CONNECTED = True

    if _PYMONGO_CLIENT is None:
        _PYMONGO_CLIENT = MongoClient(uri, uuidRepresentation="standard")

def get_db():
    """Return a PyMongo database handle (for commands/aggregations later)."""
    if _PYMONGO_CLIENT is None:
        init_mongo()
    db = _PYMONGO_CLIENT.get_database()
    if db.name is None or db.name == "":
        db = _PYMONGO_CLIENT[_DB_NAME]
    return db
