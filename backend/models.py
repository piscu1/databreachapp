from django.contrib.auth.models import AbstractUser
from django.db import models
from django.contrib.auth import get_user_model

class User(AbstractUser):
    phone_number = models.CharField(max_length=20, blank=True)

UserModel = get_user_model()

class MonitoredData(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE, related_name='monitored')
    email = models.EmailField(blank=True, null=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
