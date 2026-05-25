from datetime import date
from apps.core.models import Task

def get_ai_reply(user, message):
    msg = message.lower()
    if "what should i study" in msg:
        from .ml_predictor import recommend_topic
        topic = recommend_topic(user)
        return f"Focus on {topic} today. It's your weakest subject based on recent scores."
    elif "am i on track" in msg:
        pending = Task.objects.filter(user=user, due_date__lte=date.today(), is_completed=False).count()
        if pending == 0:
            return "✅ Yes! You're on track. Keep up the momentum!"
        else:
            return f"⚠️ You have {pending} overdue tasks. Consider using auto-reschedule."
    else:
        return "I recommend completing your pending tasks and using the Pomodoro timer to boost focus."