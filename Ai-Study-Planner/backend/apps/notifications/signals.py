from django.db.models.signals import post_save
from django.dispatch import receiver
from apps.core.models import StudySession
from .tasks import update_streaks

@receiver(post_save, sender=StudySession)
def trigger_streak_update(sender, instance, created, **kwargs):
    if created:
        update_streaks.delay()