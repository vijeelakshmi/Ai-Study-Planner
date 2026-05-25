from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    streak_days = models.IntegerField(default=0)
    last_study_date = models.DateField(null=True, blank=True)
    total_study_minutes = models.IntegerField(default=0)

    def __str__(self):
        return self.username