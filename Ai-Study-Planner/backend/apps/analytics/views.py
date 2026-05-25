from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum, Count, Avg
from datetime import date, timedelta
from apps.core.models import StudySession, Task, Score
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from django.http import HttpResponse

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    user = request.user
    today = date.today()
    today_tasks = Task.objects.filter(user=user, due_date=today)
    completed_today = today_tasks.filter(is_completed=True).count()
    total_today = today_tasks.count()
    week_ago = today - timedelta(days=7)
    minutes_week = StudySession.objects.filter(user=user, date__gte=week_ago).aggregate(total=Sum('minutes'))['total'] or 0
    subject_scores = Score.objects.filter(user=user).values('subject__name').annotate(avg_score=Avg('value'))
    return Response({
        'today_progress': {'completed': completed_today, 'total': total_today},
        'streak_days': user.streak_days,
        'weekly_study_minutes': minutes_week,
        'subject_performance': list(subject_scores),
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def generate_pdf_report(request):
    user = request.user
    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = f'attachment; filename="study_report_{date.today()}.pdf"'
    p = canvas.Canvas(response, pagesize=letter)
    width, height = letter
    p.drawString(100, height - 50, f"AI Study Planner Report for {user.username}")
    p.drawString(100, height - 70, f"Date: {date.today()}")
    p.drawString(100, height - 90, f"Streak: {user.streak_days} days")
    total_minutes = StudySession.objects.filter(user=user).aggregate(Sum('minutes'))['minutes__sum'] or 0
    p.drawString(100, height - 110, f"Total study time: {total_minutes} minutes")
    comp_rate = Task.objects.filter(user=user, is_completed=True).count()
    total_tasks = Task.objects.filter(user=user).count()
    if total_tasks:
        p.drawString(100, height - 130, f"Completion rate: {comp_rate/total_tasks*100:.1f}%")
    p.save()
    return response