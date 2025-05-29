from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, LogoutView, MonitoredDataViewSet, TermsView, PasswordResetRequest, MyTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView

router = DefaultRouter()
router.register(r'monitored', MonitoredDataViewSet, basename='monitored')

urlpatterns = [
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair_custom'),
    path('api/logout/', LogoutView.as_view(), name='logout'),
    path('api/reset-password/', PasswordResetRequest.as_view(), name='password_reset'),
    path('api/terms/', TermsView.as_view(), name='terms'),
    path('api/', include(router.urls)),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
