from rest_framework import generics, permissions, viewsets
from rest_framework.response import Response
from django.contrib.auth import logout, get_user_model
from rest_framework.views import APIView
from rest_framework import status
from django.core.mail import send_mail
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import RegisterSerializer, MonitoredDataSerializer, MyTokenObtainPairSerializer, ProfileSerializer
from .models import MonitoredData
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes, force_str
from django.contrib.auth.tokens import default_token_generator
import requests
from .tasks import check_single_email_now, check_monitored_emails

User = get_user_model()

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Cont creat cu succes!'}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    permission_classes = (permissions.AllowAny,)

class LogoutView(APIView):
    def post(self, request):
        logout(request)
        return Response({"message": "Logged out"})

class MonitoredDataViewSet(viewsets.ModelViewSet):
    serializer_class = MonitoredDataSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MonitoredData.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        monitored = serializer.save(user=self.request.user)
        check_single_email_now.delay(
            monitored.email,
            self.request.user.email
        )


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

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        serializer = RegisterSerializer(user)
        return Response(serializer.data)

    def put(self, request):
        user = request.user
        data = request.data

        if 'password' in data and data['password']:
            user.set_password(data['password'])
        if 'email' in data:
            user.email = data['email']
            user.username = data['email'] 
        if 'phone_number' in data:
            user.phone_number = data['phone_number']

        user.save()
        return Response({'message': 'Datele au fost actualizate.'})
    
class ForgotPasswordView(APIView):
    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
            token = default_token_generator.make_token(user)
            uid = urlsafe_base64_encode(force_bytes(user.pk))

            reset_url = f"http://localhost:3000/reset-password/{uid}/{token}"

            send_mail(
                'Resetare parolă',
                f'Accesează acest link pentru a-ți reseta parola: {reset_url}',
                'noreply@example.com',
                [email],
                fail_silently=False,
            )

            return Response({'detail': 'Email trimis.'})
        except user.DoesNotExist:
            return Response({'detail': 'Email invalid.'}, status=status.HTTP_400_BAD_REQUEST)
        
class ResetPasswordView(APIView):
    def post(self, request, uidb64, token):
        try:
            uid = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=uid)
        except (user.DoesNotExist, ValueError, TypeError, OverflowError):
            return Response({'detail': 'Link invalid.'}, status=400)

        if not default_token_generator.check_token(user, token):
            return Response({'detail': 'Token expirat sau invalid.'}, status=400)

        new_password = request.data.get('password')
        if not new_password:
            return Response({'detail': 'Parolă lipsă.'}, status=400)

        user.set_password(new_password)
        user.save()
        return Response({'detail': 'Parola a fost resetată.'})
    
class BreachCheckView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        if not email:
            return Response({'error': 'Email lipsă'}, status=status.HTTP_400_BAD_REQUEST)

        headers = {
            'hibp-api-key': '<enter your api key here>',
            'user-agent': 'breach-check-app'
        }
        response = requests.get(f'https://haveibeenpwned.com/api/v3/breachedaccount/{email}', headers=headers)

        if response.status_code == 404:
            return Response({'breaches': []})
        elif response.status_code == 200:
            return Response({'breaches': response.json()})
        else:
            return Response({'error': 'Eroare externă'}, status=response.status_code)
        
class HIBPCheckView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        if not email:
            return Response({'error': 'Email required'}, status=400)

        url = f"https://haveibeenpwned.com/api/v3/breachedaccount/{email}?truncateResponse=false"
        headers = {
            "hibp-api-key": "<api key here>",
            "User-Agent": "BreachMonitorApp"
        }

        response = requests.get(url, headers=headers)

        if response.status_code == 404:
            return Response([], status=200)
        elif response.status_code == 200:
            raw_data = response.json()
            breaches = []

            for breach in raw_data:
                data_classes = breach.get("DataClasses", [])
                pwn_count = breach.get("PwnCount", 0)
                score = 0

                for item in data_classes:
                    if item in ['Passwords', 'CreditCard', 'SSN', 'GovernmentID', 'PasswordsEncrypted']:
                        score += 3
                    elif item in ['Email addresses', 'Phone numbers', 'Physical addresses']:
                        score += 2
                    else:
                        score += 1

                breaches.append({
                    "Title": breach.get("Title") or breach.get("Name") or "Necunoscut",
                    "Domain": breach.get("Domain") or "necunoscut",
                    "BreachDate": breach.get("BreachDate") or "necunoscut",
                    "PwnCount": pwn_count,
                    "Description": breach.get("Description") or "Fără descriere.",
                    "DataClasses": data_classes,
                    "LogoPath": breach.get("LogoPath"),
                    "RiskScore": score
                })

            return Response(breaches, status=200)
        else:
            return Response({'error': f'HIBP error: {response.status_code}'}, status=response.status_code)