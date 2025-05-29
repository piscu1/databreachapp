from rest_framework import generics, permissions, viewsets
from rest_framework.response import Response
from django.contrib.auth import logout
from rest_framework.views import APIView
from rest_framework import status
from django.core.mail import send_mail
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import RegisterSerializer, MonitoredDataSerializer, MyTokenObtainPairSerializer
from .models import MonitoredData

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = (permissions.AllowAny,)

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    permission_classes = (permissions.AllowAny,)

class LogoutView(APIView):
    def post(self, request):
        logout(request)
        return Response({"message": "Logged out"})

class MonitoredDataViewSet(viewsets.ModelViewSet):
    serializer_class = MonitoredDataSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return MonitoredData.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class TermsView(APIView):
    permission_classes = (permissions.AllowAny,)

    def get(self, request):
        terms_text = "Aici introdu textul complet al termenilor și condițiilor."
        return Response({"terms": terms_text})

class PasswordResetRequest(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        email = request.data.get('email')
        send_mail(
            'Resetare Parola',
            'Pentru resetarea parolei, accesează linkul: http://exemplu/reset-password-link',
            'noreply@example.com',
            [email],
            fail_silently=False,
        )
        return Response({"message": "Email trimis dacă există cont cu această adresă."})
