from celery import shared_task
from django.core.mail import send_mail
from datetime import date, timedelta
from apps.core.models import Task
from apps.users.models import User

@shared_task
def send_overdue_reminders():
    today = date.today()
    overdue_tasks = Task.objects.filter(due_date__lt=today, is_completed=False).select_related('user')
    users = set(task.user for task in overdue_tasks)
    for user in users:
        count = overdue_tasks.filter(user=user).count()
        send_mail(
            'Overdue Study Tasks',
            f'You have {count} overdue tasks. Please reschedule or complete them.',
            'noreply@aistudy.com',
            [user.email],
            fail_silently=True,
        )
    return f"Reminded {len(users)} users about overdue tasks."

@shared_task
def update_streaks():
    today = date.today()
    for user in User.objects.all():
        if Task.objects.filter(user=user, due_date=today, is_completed=True).exists():
            if user.last_study_date == today - timedelta(days=1):
                user.streak_days += 1
            elif user.last_study_date != today:
                user.streak_days = 1
            user.last_study_date = today
            user.save()