from rest_framework import serializers
from .models import Vehiculo, Alquiler

class VehiculoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehiculo
        fields = "__all__"

class AlquilerSerializer(serializers.ModelSerializer):
    vehicle_name = serializers.CharField(source="vehicle_id.name", read_only=True)
    vehicle_plate = serializers.CharField(source="vehicle_id.plate", read_only=True)

    class Meta:
        model = Alquiler
        fields = ["id", "vehicle_id", "vehicle_name", "vehicle_plate", "customer_name", "total", "status", "created_at"]