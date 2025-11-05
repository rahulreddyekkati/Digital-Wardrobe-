from django.urls import path
from .views import ItemListCreate, ItemDetail

urlpatterns = [
    path("items/", ItemListCreate.as_view(), name="item-list-create"),
    path("items/<str:item_id>/", ItemDetail.as_view(), name="item-detail"),
]
