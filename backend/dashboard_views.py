from rest_framework import viewsets, permissions
from .models import MonitoredData
from .serializers import MonitoredDataSerializer

class MonitoredDataViewSet(viewsets.ModelViewSet):
    serializer_class = MonitoredDataSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MonitoredData.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)