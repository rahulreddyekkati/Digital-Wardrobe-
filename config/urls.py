from django.urls import path, include
from common.views import HealthView, DbHealthView, PingView
from authx.views import RegisterView, LoginView, RefreshView, MeView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("api/health/", HealthView.as_view(), name="health"),
    path("api/db/health/", DbHealthView.as_view(), name="db-health"),
    path("api/db/ping/", PingView.as_view(), name="db-ping"),

    path("api/auth/register/", RegisterView.as_view(), name="auth-register"),
    path("api/auth/login/", LoginView.as_view(), name="auth-login"),
    path("api/auth/refresh/", RefreshView.as_view(), name="auth-refresh"),
    path("api/auth/me/", MeView.as_view(), name="auth-me"),
    path("api/", include(("wardrobe.urls", "wardrobe"))),
] + (static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) if settings.DEBUG else [])



