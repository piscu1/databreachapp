from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from .notify import simulate_breach_check

class BreachAlertSimulator(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        results = simulate_breach_check()
        return Response(results)