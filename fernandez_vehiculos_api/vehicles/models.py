from django.db import models

class Estado(models.TextChoices):
        RESERVED = "reserved", "Reservado"
        ACTIVE = "active", "Activo"
        CLOSED = "closed", "Cerrado"
        CANCELLED = "cancelled", "Cancelado"

class Vehiculo(models.Model):
    name = models.CharField(max_length=120, unique=True)
    plate = models.CharField(max_length=10, unique=True)
    brand = models.CharField(max_length=40)
    daily_rate = models.DecimalField(max_digits=10, decimal_places=2)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name



class Alquiler(models.Model):
    vehicle_id = models.ForeignKey(Vehiculo, on_delete=models.PROTECT, related_name="alquileres")
    customer_name = models.CharField(max_length=120)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
            max_length=20,
            choices=Estado.choices,
            default=Estado.RESERVED
        )
    created_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return f"{self.vehicle_id.name} ({self.vehicle_id.plate})"