from django.urls import path, include
from .auth_views import RegisterView, EmailLoginView
from .views import ProfileView, MonitoredDataViewSet, ForgotPasswordView, ResetPasswordView, HIBPCheckView
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'monitored', MonitoredDataViewSet, basename='monitored')

urlpatterns = [
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/login/', EmailLoginView.as_view(), name='token_obtain_pair'),
    path('api/', include(router.urls)),
    path('api/profile/', ProfileView.as_view(), name='profile'),
    path('api/forgot-password/', ForgotPasswordView.as_view(), name='forgot-password'),
    path('api/reset-password/<uidb64>/<token>/', ResetPasswordView.as_view(), name='reset-password'),
    path('api/check-breach/', HIBPCheckView.as_view(), name='check-breach'),
]
