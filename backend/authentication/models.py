# authentication/models.py
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    """
    Custom user model inheriting from Django's AbstractUser.
    """
    # You can add custom fields here if needed
    pass