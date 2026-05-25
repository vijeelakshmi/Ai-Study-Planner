from datetime import date, timedelta
from apps.core.models import Task, Score, Subject

def generate_weekly_plan(user, daily_hours=4):
    subjects = Subject.objects.filter(user=user)
    scores = {}
    for sub in subjects:
        last_score = Score.objects.filter(user=user, subject=sub).order_by('-date').first()
        scores[sub.id] = last_score.value if last_score else 60

    total_weakness = sum(100 - s for s in scores.values())
    if total_weakness == 0:
        total_weakness = 1

    plan_tasks = []
    start_date = date.today()
    for day_offset in range(7):
        study_date = start_date + timedelta(days=day_offset)
        for sub in subjects:
            weight = (100 - scores[sub.id]) / total_weakness
            minutes = int(daily_hours * 60 * weight)
            minutes = max(30, min(120, minutes))
            task = Task(
                user=user,
                subject=sub,
                title=f"AI Plan: Study {sub.name} ({minutes} min)",
                due_date=study_date,
                estimated_minutes=minutes
            )
            plan_tasks.append(task)

    Task.objects.filter(user=user, due_date__gte=date.today()).delete()
    Task.objects.bulk_create(plan_tasks)
    return plan_tasks

def auto_reschedule_missed(user):
    today = date.today()
    missed = Task.objects.filter(user=user, due_date__lt=today, is_completed=False)
    count = missed.count()
    for task in missed:
        task.due_date = today + timedelta(days=1)
        task.save()
    return count