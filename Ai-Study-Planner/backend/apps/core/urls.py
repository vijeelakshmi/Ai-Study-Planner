from rest_framework.routers import DefaultRouter
from .views import (
    SubjectViewSet,
    TaskViewSet,
    StudySessionViewSet,
    ScoreViewSet,
    ExamViewSet
)

router = DefaultRouter()

router.register(r'subjects', SubjectViewSet, basename='subjects')
router.register(r'tasks', TaskViewSet, basename='tasks')
router.register(r'sessions', StudySessionViewSet, basename='sessions')
router.register(r'scores', ScoreViewSet, basename='scores')
router.register(r'exams', ExamViewSet, basename='exams')

urlpatterns = router.urls