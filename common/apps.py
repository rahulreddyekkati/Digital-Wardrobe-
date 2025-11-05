from django.apps import AppConfig

class CommonConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "common"

    def ready(self):
        # Initialize Mongo connections when Django starts
        from shared.mongo import init_mongo
        init_mongo()
