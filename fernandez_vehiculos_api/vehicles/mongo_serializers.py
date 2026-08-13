from rest_framework import serializers

class ACCION_CHOICES:
      CREATED = "CREATED"
      UPDATED = "UPDATED"
      MAINTENANCE = "MAINTENANCE"
      DISABLED = "DISABLED"

      CHOICES = [
            (CREATED, "Creado"),
            (UPDATED, "Actualizado"),
            (MAINTENANCE, "Mantenimiento"),
            (DISABLED, "Deshabilitado"),
        ]

class SOURCE_CHOICES:
      SYSTEM = "SYSTEM"
      MOBILE = "MOBILE"

      CHOICES = [
            (SYSTEM, "Sistema"),
            (MOBILE, "Móvil"),
        ]
      
class BITACORA_CHOICES:
        CREATED = "creado"
        PICKED_UP = "recogido"
        RETURNED = "devuelto"
        PAID = "pagado"
        CANCELLED = "cancelado"

        CHOICES = [
            (CREATED, "Creado"),
            (PICKED_UP, "Recogido"),
            (RETURNED, "Devuelto"),
            (PAID, "Pagado"),
            (CANCELLED, "Cancelado"),
        ]

class FUENTE_CHOICES:
        WEB = "web"
        MOBILE = "mobile"
        SYSTEM = "system"

        CHOICES = [
            (WEB, "Web"),
            (MOBILE, "Mobile"),
            (SYSTEM, "System"),
        ]

class FleetlogSerializer(serializers.Serializer):
    _id = serializers.CharField()
    vehicle_id = serializers.IntegerField()
    action = serializers.ChoiceField(
          choices=ACCION_CHOICES.CHOICES,
          default=ACCION_CHOICES.CREATED
    )
    note = serializers.CharField()
    source = serializers.ChoiceField(
        choices=SOURCE_CHOICES.CHOICES,
        default=SOURCE_CHOICES.SYSTEM
    )
    created_at = serializers.DateField(required=False)      



class RentalEventSerializer(serializers.Serializer):
    rental_id = serializers.IntegerField() 
    fleet_log_id = serializers.ChoiceField(
        choices=BITACORA_CHOICES.CHOICES,
        default=BITACORA_CHOICES.CREATED
    )
    source = serializers.ChoiceField(
        choices=FUENTE_CHOICES.CHOICES,
        default=FUENTE_CHOICES.WEB
    )
    note = serializers.CharField(required=False, allow_blank=True)
    created_at =  serializers.DateField(required=False)      


