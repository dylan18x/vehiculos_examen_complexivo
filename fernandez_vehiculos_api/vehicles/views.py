from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Vehiculo, Alquiler
from .serializers import VehiculoSerializer, AlquilerSerializer
from .permissions import IsAdminOrReadOnly

class VehiculoViewSet(viewsets.ModelViewSet):
    queryset = Vehiculo.objects.all().order_by("id")
    serializer_class = VehiculoSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["name", "plate", "brand"]
    ordering_fields = ["id", "name"]

class AlquilerViewSet(viewsets.ModelViewSet):
    queryset = Alquiler.objects.all().order_by("-id")
    serializer_class = AlquilerSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["status"]
    search_fields = ["customer_name", "vehicle_id__plate", "vehicle_id__color", "vehicle_id__brand"]
    ordering_fields = ["id", "created_at"]


    def get_permissions(self):
        # Público: SOLO listar vehículos
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()