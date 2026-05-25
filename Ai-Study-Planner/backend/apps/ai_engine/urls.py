from django.urls import path
from .views import generate_plan, reschedule, predict_score_view, recommend_topic_view, chat_view

urlpatterns = [
    path('plan/generate/', generate_plan),        # matches /api/ai/plan/generate/
    path('plan/reschedule/', reschedule),
    path('predict/<str:subject_name>/', predict_score_view),
    path('recommend/', recommend_topic_view),
    path('chat/', chat_view),
]